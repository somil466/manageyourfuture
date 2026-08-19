import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Polyhedron3D {
  center: Point3D;
  size: number;
  rotation: { x: number; y: number; z: number };
  rotSpeed: { x: number; y: number; z: number };
  color: string;
  type: 'octahedron' | 'cube' | 'prism';
  vertices: Point3D[];
  edges: [number, number][];
  faces: [number, number, number][];
}

interface Star3D {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  alpha: number;
}

export const ThreeDBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let scrollY = window.scrollY || 0;
    let targetScrollY = scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY || 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX - width / 2) * 0.0006;
      targetMouseY = (e.clientY - height / 2) * 0.0006;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 3D Camera / Field of View
    const FOV = 480;
    const WORLD_DEPTH = 2400;

    // 1. Initialize 3D Stars & Stardust
    const starCount = Math.min(220, Math.floor(window.innerWidth / 6));
    const stars: Star3D[] = [];
    const starColors = ['#818cf8', '#22d3ee', '#38bdf8', '#34d399', '#fbbf24', '#ffffff'];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * width * 2.8,
        y: (Math.random() - 0.5) * height * 2.8,
        z: Math.random() * WORLD_DEPTH,
        size: Math.random() * 2.4 + 1.0,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    // 2. Helper to create 3D Octahedron with Faces for Volumetric 3D Glass Look
    const createOctahedron = (center: Point3D, size: number, color: string): Polyhedron3D => {
      const s = size;
      const vertices: Point3D[] = [
        { x: 0, y: -s, z: 0 },   // 0: top
        { x: s, y: 0, z: 0 },    // 1: right
        { x: 0, y: 0, z: s },    // 2: front
        { x: -s, y: 0, z: 0 },   // 3: left
        { x: 0, y: 0, z: -s },   // 4: back
        { x: 0, y: s, z: 0 },    // 5: bottom
      ];
      const edges: [number, number][] = [
        [0, 1], [0, 2], [0, 3], [0, 4],
        [5, 1], [5, 2], [5, 3], [5, 4],
        [1, 2], [2, 3], [3, 4], [4, 1],
      ];
      const faces: [number, number, number][] = [
        [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
        [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
      ];
      return {
        center,
        size,
        rotation: { x: Math.random() * Math.PI, y: Math.random() * Math.PI, z: Math.random() * Math.PI },
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.016,
          y: (Math.random() - 0.5) * 0.016,
          z: (Math.random() - 0.5) * 0.012,
        },
        color,
        type: 'octahedron',
        vertices,
        edges,
        faces,
      };
    };

    // 3. Initialize Floating 3D Geometric Crystals across depths
    const crystalColors = ['#06b6d4', '#6366f1', '#10b981', '#f59e0b', '#a855f7', '#38bdf8'];
    const polyhedra: Polyhedron3D[] = [];
    const polyCount = Math.min(20, Math.floor(window.innerWidth / 70));

    for (let i = 0; i < polyCount; i++) {
      polyhedra.push(
        createOctahedron(
          {
            x: (Math.random() - 0.5) * width * 2.2,
            y: (Math.random() - 0.5) * height * 2.2,
            z: Math.random() * WORLD_DEPTH + 80,
          },
          Math.random() * 38 + 24,
          crystalColors[i % crystalColors.length]
        )
      );
    }

    // 4. 3D Projection Calculation
    const project = (p: Point3D, cx: number, cy: number) => {
      const scale = FOV / Math.max(10, FOV + p.z);
      return {
        x: cx + p.x * scale,
        y: cy + p.y * scale,
        scale,
        visible: p.z > -FOV + 10,
      };
    };

    // 5. 3D Rotation Calculation
    const rotatePoint = (p: Point3D, rot: { x: number; y: number; z: number }): Point3D => {
      let y1 = p.y * Math.cos(rot.x) - p.z * Math.sin(rot.x);
      let z1 = p.y * Math.sin(rot.x) + p.z * Math.cos(rot.x);

      let x2 = p.x * Math.cos(rot.y) + z1 * Math.sin(rot.y);
      let z2 = -p.x * Math.sin(rot.y) + z1 * Math.cos(rot.y);

      let x3 = x2 * Math.cos(rot.z) - y1 * Math.sin(rot.z);
      let y3 = x2 * Math.sin(rot.z) + y1 * Math.cos(rot.z);

      return { x: x3, y: y3, z: z2 };
    };

    let tick = 0;

    // Main 3D Animation Engine
    const render = () => {
      tick += 1;
      scrollY += (targetScrollY - scrollY) * 0.09;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      // Scroll speed modifier (produces warp travel acceleration when scrolling)
      const scrollSpeed = (targetScrollY - scrollY) * 0.9;

      // --- LAYER 1: 3D Horizon Topography Perspective Grid ---
      const gridZOffset = (scrollY * 0.8 + tick * 1.5) % 110;
      const gridPitch = 0.58 + mouseY * 0.5;
      const gridYaw = mouseX * 0.45;
      const gridYBase = height * 0.42;

      ctx.save();
      ctx.lineWidth = 1.2;

      // Transverse Depth Grid Rings
      for (let z = 90; z < WORLD_DEPTH; z += 90) {
        const adjustedZ = z - gridZOffset;
        if (adjustedZ <= 20) continue;

        const scale = FOV / (FOV + adjustedZ);
        const alpha = Math.max(0, (1 - adjustedZ / WORLD_DEPTH) * 0.35);
        if (alpha <= 0.01) continue;

        const leftX = cx - (width * 1.6) * scale;
        const rightX = cx + (width * 1.6) * scale;
        const py = cy + (gridYBase + adjustedZ * gridPitch * 0.32) * scale;

        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(leftX, py);
        ctx.lineTo(rightX, py);
        ctx.stroke();
      }

      // Longitudinal Radiating Lines
      const lineSpread = 18;
      for (let i = -lineSpread; i <= lineSpread; i++) {
        const xOffset = (i * (width / lineSpread)) * 1.25;
        const pNear = project({ x: xOffset, y: gridYBase, z: 20 }, cx, cy);
        const pFar = project({ x: xOffset * 1.9 + gridYaw * 700, y: gridYBase + WORLD_DEPTH * gridPitch * 0.28, z: WORLD_DEPTH }, cx, cy);

        const grad = ctx.createLinearGradient(pNear.x, pNear.y, pFar.x, pFar.y);
        grad.addColorStop(0, 'rgba(6, 182, 212, 0.42)');
        grad.addColorStop(0.5, 'rgba(99, 102, 241, 0.22)');
        grad.addColorStop(1, 'rgba(6, 182, 212, 0)');

        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(pNear.x, pNear.y);
        ctx.lineTo(pFar.x, pFar.y);
        ctx.stroke();
      }
      ctx.restore();

      // --- LAYER 2: 3D Stardust Warp Field ---
      stars.forEach((star) => {
        star.z -= (1.8 + scrollSpeed * 0.5);
        if (star.z < 10) {
          star.z = WORLD_DEPTH;
          star.x = (Math.random() - 0.5) * width * 2.8;
          star.y = (Math.random() - 0.5) * height * 2.8;
        } else if (star.z > WORLD_DEPTH) {
          star.z = 10;
        }

        const proj = project(
          {
            x: star.x + mouseX * star.z * 0.25,
            y: star.y + mouseY * star.z * 0.25 - (scrollY * 0.35) % height,
            z: star.z,
          },
          cx,
          cy
        );

        if (proj.visible && proj.x >= -60 && proj.x <= width + 60 && proj.y >= -60 && proj.y <= height + 60) {
          const depthAlpha = Math.max(0.06, Math.min(0.95, (1 - star.z / WORLD_DEPTH) * star.alpha));
          const r = Math.max(0.7, star.size * proj.scale * 2.4);

          ctx.fillStyle = star.color;
          ctx.globalAlpha = depthAlpha;
          ctx.beginPath();
          ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
          ctx.fill();

          // Luminous aura on close stars
          if (proj.scale > 0.55) {
            ctx.fillStyle = star.color;
            ctx.globalAlpha = depthAlpha * 0.35;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, r * 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });
      ctx.globalAlpha = 1.0;

      // --- LAYER 3: 3D Polyhedral Crystals with Translucent Glass Facets ---
      polyhedra.forEach((poly) => {
        poly.rotation.x += poly.rotSpeed.x + (scrollSpeed * 0.0012);
        poly.rotation.y += poly.rotSpeed.y + 0.005;
        poly.rotation.z += poly.rotSpeed.z;

        const currentZ = ((poly.center.z - scrollY * 0.55) % WORLD_DEPTH + WORLD_DEPTH) % WORLD_DEPTH;
        const currentY = poly.center.y - (scrollY * 0.18);

        const centerTransformed: Point3D = {
          x: poly.center.x + mouseX * currentZ * 0.35,
          y: currentY + mouseY * currentZ * 0.35,
          z: currentZ,
        };

        const centerProj = project(centerTransformed, cx, cy);

        if (centerProj.visible && centerTransformed.z > 60 && centerTransformed.z < WORLD_DEPTH) {
          const depthFade = Math.max(0, 1 - centerTransformed.z / WORLD_DEPTH);
          const edgeAlpha = Math.min(0.95, depthFade * 0.85);

          const rotatedVertices = poly.vertices.map((v) => rotatePoint(v, poly.rotation));
          const projectedVertices = rotatedVertices.map((v) => {
            const worldPoint: Point3D = {
              x: centerTransformed.x + v.x,
              y: centerTransformed.y + v.y,
              z: centerTransformed.z + v.z,
            };
            return project(worldPoint, cx, cy);
          });

          ctx.save();

          // Render Translucent Faces
          poly.faces.forEach(([i1, i2, i3]) => {
            const p1 = projectedVertices[i1];
            const p2 = projectedVertices[i2];
            const p3 = projectedVertices[i3];

            if (p1 && p2 && p3 && p1.visible && p2.visible && p3.visible) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.lineTo(p3.x, p3.y);
              ctx.closePath();
              ctx.fillStyle = poly.color;
              ctx.globalAlpha = depthFade * 0.08;
              ctx.fill();
            }
          });

          // Render Glowing Wireframe Edges
          ctx.lineWidth = Math.max(1.2, 2.2 * centerProj.scale * 2);
          ctx.strokeStyle = poly.color;
          ctx.globalAlpha = edgeAlpha;
          ctx.shadowColor = poly.color;
          ctx.shadowBlur = 16 * centerProj.scale;

          poly.edges.forEach(([i1, i2]) => {
            const p1 = projectedVertices[i1];
            const p2 = projectedVertices[i2];
            if (p1 && p2 && p1.visible && p2.visible) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });

          // Render Glowing Vertex Points
          projectedVertices.forEach((pv) => {
            if (pv.visible) {
              ctx.fillStyle = '#ffffff';
              ctx.globalAlpha = Math.min(1, edgeAlpha * 1.3);
              ctx.beginPath();
              ctx.arc(pv.x, pv.y, Math.max(1.5, 3.0 * centerProj.scale), 0, Math.PI * 2);
              ctx.fill();
            }
          });

          ctx.restore();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* 1. Deep Cosmic Atmosphere Horizon */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070b12]">
        
        {/* Luminous Top Indigo/Cyan Cosmic Horizon */}
        <div 
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] rounded-full opacity-40 blur-[140px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4338ca 0%, #06b6d4 45%, transparent 75%)' }}
        />

        {/* Deep Sapphire Gradient Flare */}
        <div 
          className="absolute bottom-10 -right-20 w-[750px] h-[750px] rounded-full opacity-30 blur-[150px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #0284c7 0%, #0f172a 60%, transparent 85%)' }}
        />

        {/* Ambient Amber Star Flare */}
        <div 
          className="absolute top-1/2 -left-32 w-[600px] h-[600px] rounded-full opacity-25 blur-[130px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, #f59e0b 0%, #312e81 60%, transparent 80%)' }}
        />
      </div>

      {/* 2. Interactive 3D Perspective & Scroll Motion Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-95"
      />
    </>
  );
};
