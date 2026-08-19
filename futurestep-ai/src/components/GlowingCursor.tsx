import React, { useEffect, useState } from 'react';

export const GlowingCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [outerPos, setOuterPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on non-touch pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let rafId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let outerX = -100;
    let outerY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest('button') ||
          target.closest('a') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('select') ||
          target.closest('.glass-card') ||
          target.closest('[role="button"]') ||
          target.classList.contains('interactive')
        );
        setIsHovering(isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    // Multi-tier smooth trailing animation loop (lerp) for Aurora wave fluid effect
    const animate = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      outerX += (targetX - outerX) * 0.1;
      outerY += (targetY - outerY) * 0.1;

      setTrailingPos({ x: currentX, y: currentY });
      setOuterPos({ x: outerX, y: outerY });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      
      {/* 1. Large Fluid Aurora Atmospheric Halo */}
      <div
        className="fixed top-0 left-0 rounded-full transition-transform duration-100 ease-out opacity-45 blur-2xl pointer-events-none"
        style={{
          width: isHovering ? '220px' : '150px',
          height: isHovering ? '220px' : '150px',
          background: isHovering
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.45) 0%, rgba(6, 182, 212, 0.35) 45%, rgba(16, 185, 129, 0.2) 70%, transparent 85%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, rgba(6, 182, 212, 0.25) 50%, rgba(245, 158, 11, 0.15) 75%, transparent 85%)',
          transform: `translate3d(${outerPos.x - (isHovering ? 110 : 75)}px, ${outerPos.y - (isHovering ? 110 : 75)}px, 0) scale(${isClicking ? 1.3 : 1})`,
        }}
      />

      {/* 2. Rotating Chromatic Aurora Ring */}
      <div
        className="fixed top-0 left-0 rounded-full border transition-all duration-150 ease-out pointer-events-none"
        style={{
          width: isHovering ? '58px' : '36px',
          height: isHovering ? '58px' : '36px',
          borderColor: isHovering ? 'rgba(103, 232, 249, 0.8)' : 'rgba(165, 180, 252, 0.5)',
          boxShadow: isHovering
            ? '0 0 20px 3px rgba(6, 182, 212, 0.5), inset 0 0 12px rgba(99, 102, 241, 0.4)'
            : '0 0 12px 2px rgba(99, 102, 241, 0.3)',
          transform: `translate3d(${trailingPos.x - (isHovering ? 29 : 18)}px, ${trailingPos.y - (isHovering ? 29 : 18)}px, 0) scale(${isClicking ? 0.75 : 1})`,
          backgroundColor: isHovering ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
        }}
      />

      {/* 3. Sharp Pinpoint Aurora Star Core */}
      <div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-cyan-300 via-indigo-200 to-amber-200 shadow-[0_0_12px_#67e8f9] pointer-events-none"
        style={{
          transform: `translate3d(${position.x - 5}px, ${position.y - 5}px, 0) scale(${isClicking ? 1.8 : 1})`,
        }}
      />
    </div>
  );
};
