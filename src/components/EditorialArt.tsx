import React, { useEffect, useRef } from 'react';

/** Deterministic barcode generator (echoes "MADE BY SOCIETY" reference motif) */
export const BarcodeSVG: React.FC<{
  seed?: string;
  height?: number;
  color?: string;
  className?: string;
}> = ({ seed = 'SHRIKANT-DHOTRE-2026', height = 38, color = 'currentColor', className = '' }) => {
  const bars: { x: number; w: number }[] = [];
  let cursor = 0;
  for (let i = 0; i < seed.length * 3; i++) {
    const code = seed.charCodeAt(i % seed.length);
    const val = (code * (i + 7) * 13) % 10;
    const width = val > 7 ? 3 : val > 4 ? 2 : 1;
    const gap = val % 2 === 0 ? 1.5 : 2.5;
    bars.push({ x: cursor, w: width });
    cursor += width + gap;
  }

  return (
    <svg
      viewBox={`0 0 ${cursor} ${height}`}
      preserveAspectRatio="none"
      className={className}
      style={{ color }}
      aria-hidden="true"
    >
      {bars.map((b, idx) => (
        <rect key={idx} x={b.x} y={0} width={b.w} height={height} fill="currentColor" />
      ))}
    </svg>
  );
};

/** Advisory Stamp Badge (inspired by "PARENTAL ADVISORY" motif) */
export const AdvisoryBadge: React.FC<{
  top?: string;
  middle?: string;
  bottom?: string;
  variant?: 'dark' | 'light';
  className?: string;
}> = ({
  top = 'PRODUCTION',
  middle = 'ADVISORY',
  bottom = 'EXPLICIT CODE',
  variant = 'light',
  className = '',
}) => {
  const isLight = variant === 'light';
  return (
    <div
      className={`inline-flex flex-col border-2 font-condensed select-none ${
        isLight
          ? 'border-paper bg-obsidian text-paper'
          : 'border-ink bg-paper text-ink'
      } ${className}`}
    >
      <div
        className={`px-2 py-[1px] text-center font-mono text-[8px] font-bold tracking-[0.28em] border-b ${
          isLight ? 'border-paper' : 'border-ink'
        }`}
      >
        {top}
      </div>
      <div className="px-2.5 py-0.5 text-center text-2xl leading-[0.9] tracking-[0.04em]">
        {middle}
      </div>
      <div
        className={`px-2 py-[2px] text-center font-mono text-[7px] font-bold tracking-[0.22em] ${
          isLight ? 'bg-paper text-obsidian' : 'bg-ink text-paper'
        }`}
      >
        {bottom}
      </div>
    </div>
  );
};

/** Registration Crosshair mark (from Fight Club poster motif) */
export const CrosshairMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 26"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle cx="13" cy="13" r="4.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="13" cy="13" r="1.5" fill="currentColor" />
    <line x1="13" y1="0" x2="13" y2="26" stroke="currentColor" strokeWidth="1" />
    <line x1="0" y1="13" x2="26" y2="13" stroke="currentColor" strokeWidth="1" />
  </svg>
);

/** 3D Rotating Wireframe Globe on Canvas (inspired by DISCIPLINE poster globe) */
export const WireframeGlobe: React.FC<{
  size?: number;
  className?: string;
  strokeColor?: string;
}> = ({ size = 180, className = '', strokeColor = '#f0ede6' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let angle = 0;
    const radius = size * 0.42;
    const cx = size / 2;
    const cy = size / 2;
    const tilt = 0.34;

    const project = (lat: number, lon: number, rot: number) => {
      const x = Math.cos(lat) * Math.sin(lon + rot);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.cos(lon + rot);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
      return {
        px: cx + x * radius,
        py: cy - y2 * radius,
        z: z2,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      angle += 0.008;

      // Outer rim
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Latitudes
      for (let latDeg = -75; latDeg <= 75; latDeg += 15) {
        const lat = (latDeg * Math.PI) / 180;
        ctx.beginPath();
        for (let lonDeg = 0; lonDeg <= 360; lonDeg += 6) {
          const lon = (lonDeg * Math.PI) / 180;
          const p = project(lat, lon, angle);
          if (lonDeg === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Longitudes
      for (let lonDeg = 0; lonDeg < 180; lonDeg += 18) {
        const lon = (lonDeg * Math.PI) / 180;
        ctx.beginPath();
        for (let latDeg = -90; latDeg <= 90; latDeg += 6) {
          const lat = (latDeg * Math.PI) / 180;
          const p = project(lat, lon, angle);
          if (latDeg === -90) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.strokeStyle = strokeColor;
        ctx.globalAlpha = 0.6;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [size, strokeColor]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={className}
      aria-label="Rotating wireframe globe"
    />
  );
};

/** Interactive Hero Brutalist Halftone Visual + Rising Smoke/Code Particles */
export const HeroCanvasArt: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let tick = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX / window.innerWidth;
      pointerY = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    // Smoke / ink particles rising from the architectural centerpiece
    const particles = Array.from({ length: 58 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 4.5,
      speed: 0.001 + Math.random() * 0.0022,
      drift: (Math.random() - 0.5) * 0.001,
      phase: i * 0.7,
      alpha: 0.08 + Math.random() * 0.25,
    }));

    const draw = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Subtle interactive halftone dot field reacting to cursor
      const step = width < 640 ? 22 : 26;
      const focusX = pointerX * width;
      const focusY = pointerY * height;

      for (let gx = 0; gx < width; gx += step) {
        for (let gy = 0; gy < height; gy += step) {
          const dx = gx - focusX;
          const dy = gy - focusY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const wave = Math.sin(dist * 0.012 - tick * 1.4);
          const proximity = Math.max(0, 1 - dist / 280);
          const r = Math.max(0.6, proximity * 3.1 + (wave > 0.65 ? 0.8 : 0.35));

          if (proximity > 0.04 || (gx + gy) % (step * 2) === 0) {
            ctx.beginPath();
            ctx.arc(gx, gy, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(11, 11, 11, ${0.06 + proximity * 0.28})`;
            ctx.fill();
          }
        }
      }

      // Rising editorial ink smoke wisps around center-left
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift + Math.sin(tick + p.phase) * 0.0005;
        if (p.y < -0.05) {
          p.y = 1.05;
          p.x = 0.15 + Math.random() * 0.55;
        }
        const px = p.x * width;
        const py = p.y * height;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(11, 11, 11, ${p.alpha * Math.sin(Math.min(Math.max(p.y, 0), 1) * Math.PI)})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};

/** Procedural brutalist ascending staircase silhouette art (echoing DISCIPLINE poster) */
export const StaircaseAscentArt: React.FC<{ className?: string }> = ({ className = '' }) => {
  const steps = 22;
  return (
    <div
      className={`relative overflow-hidden bg-[#060606] border border-paper/20 ${className}`}
    >
      {/* Shaft of blinding white light */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 32% 10%, rgba(240,237,230,0.92) 0%, rgba(240,237,230,0.22) 38%, rgba(6,6,6,1) 75%)',
        }}
      />
      <svg
        viewBox="0 0 360 460"
        className="relative z-10 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Ascending staircase into light"
      >
        {/* Diagonal light ray */}
        <polygon
          points="70,0 185,0 325,460 110,460"
          fill="url(#lightShaft)"
          opacity="0.32"
        />
        <defs>
          <linearGradient id="lightShaft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0ede6" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#f0ede6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#060606" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ascending brutalist concrete stairs */}
        {Array.from({ length: steps }).map((_, i) => {
          const t = i / (steps - 1);
          const y = 78 + t * 382;
          const x = 105 + t * 92;
          const w = 52 + t * 112;
          const h = 7 + t * 10;
          const brightness = Math.round(238 - t * 165);
          return (
            <g key={i}>
              {/* Stair tread */}
              <polygon
                points={`${x},${y} ${x + w},${y} ${x + w + 8},${y + h * 0.45} ${x + 8},${y + h * 0.45}`}
                fill={`rgb(${brightness},${brightness},${brightness - 4})`}
                opacity={0.95 - t * 0.25}
              />
              {/* Stair riser */}
              <rect
                x={x + 8}
                y={y + h * 0.45}
                width={w}
                height={h * 0.75}
                fill="#111110"
              />
            </g>
          );
        })}

        {/* Tiny lone silhouette figure climbing */}
        <g transform="translate(182, 238)">
          <circle cx="0" cy="-14" r="3.4" fill="#060606" />
          <path d="M-3,-10 L3,-10 L4,4 L-4,4 Z" fill="#060606" />
          <line x1="-2" y1="4" x2="-4" y2="14" stroke="#060606" strokeWidth="2.2" />
          <line x1="2" y1="4" x2="5" y2="12" stroke="#060606" strokeWidth="2.2" />
        </g>

        {/* Subtle grain lines */}
        <text
          x="18"
          y="442"
          fill="#f0ede6"
          opacity="0.45"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9"
          letterSpacing="2"
        >
          FIG.01 // DAILY ASCENT
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 halftone-dots-light opacity-30" />
    </div>
  );
};

/** Editorial Newspaper Press Portrait Plate for About Section */
export const AboutPressSketch: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`group relative border-2 border-ink bg-newsprint overflow-hidden select-none ${className}`}
    >
      {/* Top press plate strip */}
      <div className="flex items-center justify-between border-b border-ink px-2.5 py-1 bg-ink text-paper font-mono text-[9px] tracking-[0.2em]">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-stamp" />
          EXHIBIT A-01
        </span>
        <span>PLATE // 2026</span>
      </div>

      {/* Archival monochrome newsprint duotone portrait (exact real photo / facelock) */}
      <div className="relative overflow-hidden bg-newsprint aspect-[780/858]">
        <img
          src="/assets/about-portrait.png"
          alt="Shrikant Dhotre portrait"
          className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle halftone print texture overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 halftone-dots opacity-20 mix-blend-multiply"
        />

        {/* Subtle editorial ink sheen sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-[#f0ede6]/25 to-transparent skew-x-[-18deg]"
        />

        {/* Subtle inner hairline press border + corner registration marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-paper/85" />
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-paper/85" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-paper/85" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-paper/85" />

        {/* Subtle broadsheet stamp badge */}
        <div className="pointer-events-none absolute bottom-3 left-3 bg-ink/85 text-paper px-2 py-0.5 font-mono text-[8px] font-bold tracking-[0.2em] uppercase border-l-2 border-stamp">
          S. DHOTRE // ARCHIVE
        </div>
      </div>

      {/* Bottom caption */}
      <div className="border-t border-ink px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.15em]">
        <span>FIG. 1.0 — PRESS PHOTO</span>
        <span className="font-bold">VAIJAPUR, MH</span>
      </div>
    </div>
  );
};

/** Live Animated Monochrome Case-Study Visuals for Projects Section */
export const ProjectVisual: React.FC<{ id: string; hovered?: boolean }> = ({
  id,
  hovered = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 520;
    const h = 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let t = 0;

    const draw = () => {
      t += hovered ? 0.045 : 0.018;
      ctx.fillStyle = '#0c0c0c';
      ctx.fillRect(0, 0, w, h);

      // Subtle paper noise lines
      ctx.strokeStyle = 'rgba(240,237,230,0.06)';
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 26) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let j = 0; j < h; j += 26) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(w, j);
        ctx.stroke();
      }

      if (id === 'crossq-institute') {
        // 40-table schema migration & live learning platform grid
        const nodes = [
          { x: 76, y: 150 },
          { x: 185, y: 80 },
          { x: 185, y: 220 },
          { x: 315, y: 65 },
          { x: 315, y: 150 },
          { x: 315, y: 235 },
          { x: 444, y: 150 },
        ];
        const edges = [
          [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [5, 6],
        ];
        edges.forEach(([a, b], idx) => {
          const n1 = nodes[a];
          const n2 = nodes[b];
          ctx.strokeStyle = 'rgba(240,237,230,0.35)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();

          const p = (t * 0.45 + idx * 0.19) % 1;
          const px = n1.x + (n2.x - n1.x) * p;
          const py = n1.y + (n2.y - n1.y) * p;
          ctx.fillStyle = '#f0ede6';
          ctx.fillRect(px - 4, py - 4, 8, 8);
        });
        nodes.forEach((n, idx) => {
          const pulse = Math.sin(t * 2 + idx) * 3;
          ctx.fillStyle = '#0c0c0c';
          ctx.strokeStyle = '#f0ede6';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.rect(n.x - 16 - pulse * 0.25, n.y - 16 - pulse * 0.25, 32 + pulse * 0.5, 32 + pulse * 0.5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f0ede6';
          ctx.font = 'bold 10px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`T${idx + 1}`, n.x, n.y);
        });
        ctx.fillStyle = '#f0ede6';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('NEON PG // 40 SCHEMAS', 18, 24);
      } else if (id === 'studynotion') {
        // LMS multi-channel course activity waveform
        for (let ch = 0; ch < 3; ch++) {
          ctx.beginPath();
          ctx.strokeStyle = ch === 0 ? '#f0ede6' : `rgba(240,237,230,${0.45 - ch * 0.12})`;
          ctx.lineWidth = ch === 0 ? 2.4 : 1.2;
          const baseY = 92 + ch * 58;
          for (let x = 0; x <= w; x += 3) {
            const spike =
              Math.exp(-Math.pow(((x + t * 90) % 240) - 120, 2) / 140) * -44;
            const y =
              baseY +
              Math.sin(x * 0.03 + t * (2 + ch * 0.6)) * (14 - ch * 2) +
              (ch === 0 ? spike : spike * 0.45);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.fillStyle = '#f0ede6';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.fillText('MERN LMS // JWT + CLOUDINARY', 18, 28);
      } else if (id === 'carbon-x-planet') {
        // Concentric Solidity / IPFS carbon credit verification rings
        const cx = w / 2;
        const cy = h / 2;
        [44, 74, 104, 134].forEach((r, idx) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate((idx % 2 === 0 ? 1 : -1) * t * (0.28 + idx * 0.08));
          ctx.strokeStyle = idx % 2 === 0 ? '#f0ede6' : 'rgba(240,237,230,0.45)';
          ctx.lineWidth = idx === 1 ? 3 : 1.4;
          ctx.setLineDash(idx === 2 ? [14, 8] : idx === 3 ? [6, 10] : []);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });
        ctx.fillStyle = '#f0ede6';
        ctx.font = 'bold 12px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('88 APIs', cx, cy);
      } else if (id === 'tracktoken') {
        // LLM API Cost Optimizer — 6-provider spend vs. optimized bar chart
        const providers = [
          { code: 'OAI', base: 0.88, opt: 0.50 },
          { code: 'ANT', base: 0.78, opt: 0.44 },
          { code: 'GEM', base: 0.58, opt: 0.30 },
          { code: 'MST', base: 0.52, opt: 0.28 },
          { code: 'DSK', base: 0.38, opt: 0.19 },
          { code: 'TGR', base: 0.46, opt: 0.25 },
        ];
        const chartLeft = 48;
        const chartRight = w - 40;
        const chartBottom = h - 46;
        const maxBarH = h - 108;
        const slot = (chartRight - chartLeft) / providers.length;

        // Baseline axis
        ctx.strokeStyle = 'rgba(240,237,230,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(chartLeft, chartBottom);
        ctx.lineTo(chartRight, chartBottom);
        ctx.stroke();

        providers.forEach((p, idx) => {
          const cx = chartLeft + slot * idx + slot * 0.5;
          const pulse = Math.sin(t * 2.2 + idx * 0.85) * 0.035;
          const baseH = (p.base + pulse) * maxBarH;
          const optH = (p.opt + pulse * 0.6) * maxBarH;

          // Unoptimized spend bar (outline)
          ctx.strokeStyle = 'rgba(240,237,230,0.4)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 3]);
          ctx.strokeRect(cx - 22, chartBottom - baseH, 18, baseH);
          ctx.setLineDash([]);

          // Optimized spend bar (solid paper)
          ctx.fillStyle = '#f0ede6';
          ctx.fillRect(cx + 2, chartBottom - optH, 18, optH);

          // Crimson savings cap line
          ctx.fillStyle = '#c81e1e';
          ctx.fillRect(cx - 22, chartBottom - baseH, 18, 3);

          // Provider label
          ctx.fillStyle = 'rgba(240,237,230,0.8)';
          ctx.font = 'bold 10px JetBrains Mono, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(p.code, cx, chartBottom + 18);
        });

        ctx.fillStyle = '#f0ede6';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LLM COST OPTIMIZER // 6 PROVIDERS', 18, 24);
      } else {
        // Random Forest crop recommendation feature cluster graph
        const cx = w / 2;
        const cy = h / 2;
        const pts = Array.from({ length: 14 }, (_, i) => {
          const ang = (i / 14) * Math.PI * 2 + t * 0.16;
          const rad = 58 + (i % 3) * 38;
          return {
            x: cx + Math.cos(ang) * rad * 1.45,
            y: cy + Math.sin(ang) * rad * 0.85,
          };
        });
        pts.forEach((p, i) => {
          pts.forEach((q, j) => {
            if (j <= i) return;
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 130) {
              ctx.strokeStyle = `rgba(240,237,230,${0.48 - d / 290})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          });
        });
        pts.forEach((p, i) => {
          ctx.fillStyle = i % 3 === 0 ? '#f0ede6' : '#0c0c0c';
          ctx.strokeStyle = '#f0ede6';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, i % 3 === 0 ? 6 : 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
        ctx.fillStyle = '#f0ede6';
        ctx.font = '10px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.fillText('RANDOM FOREST // 92.14% ACC', 18, 24);
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [id, hovered]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-cover block"
      aria-label={`${id} interactive visualization`}
    />
  );
};
