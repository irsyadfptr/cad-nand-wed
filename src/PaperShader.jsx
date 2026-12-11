import { useEffect, useRef } from 'react';

// Lightweight canvas shader: warm blush/champagne ambient mesh + subtle paper-stock grain.
export default function PaperShader() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let rafId = 0;
        let t = 0;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            const w = window.innerWidth;
            const h = window.innerHeight;
            canvas.width = Math.floor(w * dpr * 0.5);
            canvas.height = Math.floor(h * dpr * 0.5);
            ctx.setTransform(dpr * 0.5, 0, 0, dpr * 0.5, 0, 0);
        };

        const draw = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            ctx.clearRect(0, 0, w, h);

            const blobs = dark
                ? [
                      { x: w * (0.22 + 0.08 * Math.sin(t * 0.45)), y: h * (0.18 + 0.06 * Math.cos(t * 0.35)), r: Math.max(w, h) * 0.48, color: 'rgba(198, 46, 71, 0.16)' },
                      { x: w * (0.8 + 0.07 * Math.cos(t * 0.4)), y: h * (0.3 + 0.07 * Math.sin(t * 0.5)), r: Math.max(w, h) * 0.42, color: 'rgba(212, 163, 89, 0.13)' },
                      { x: w * (0.5 + 0.09 * Math.sin(t * 0.3)), y: h * (0.82 + 0.05 * Math.cos(t * 0.4)), r: Math.max(w, h) * 0.5, color: 'rgba(130, 62, 108, 0.14)' },
                  ]
                : [
                      { x: w * (0.2 + 0.08 * Math.sin(t * 0.45)), y: h * (0.16 + 0.06 * Math.cos(t * 0.35)), r: Math.max(w, h) * 0.5, color: 'rgba(251, 214, 220, 0.78)' },
                      { x: w * (0.82 + 0.07 * Math.cos(t * 0.4)), y: h * (0.26 + 0.07 * Math.sin(t * 0.5)), r: Math.max(w, h) * 0.42, color: 'rgba(244, 213, 174, 0.48)' },
                      { x: w * (0.48 + 0.09 * Math.sin(t * 0.3)), y: h * (0.82 + 0.05 * Math.cos(t * 0.4)), r: Math.max(w, h) * 0.46, color: 'rgba(236, 190, 206, 0.42)' },
                  ];

            blobs.forEach((b) => {
                const g = ctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
                g.addColorStop(0, b.color);
                g.addColorStop(1, 'rgba(251, 247, 242, 0)');
                ctx.fillStyle = g;
                ctx.fillRect(0, 0, w, h);
            });

            if (!reduced) {
                t += 0.012;
                rafId = requestAnimationFrame(draw);
            }
        };

        resize();
        draw();
        window.addEventListener('resize', resize);
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div className="paper-shader-layer" aria-hidden="true">
            <canvas ref={canvasRef} className="paper-shader-canvas" />
            <div className="paper-grain" />
        </div>
    );
}
