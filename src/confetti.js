// Lightweight canvas confetti & heart burst engine with reduced-motion support.

const COLORS = ['#c62e47', '#d4a359', '#f29aa8', '#636b46', '#251624', '#fff2d6'];

function drawHeart(ctx, size) {
    const s = size * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.45, -s * 1.15, s * 0.55, 0, s * 1.15);
    ctx.bezierCurveTo(s * 1.15, s * 0.55, s, -s * 0.45, 0, s * 0.35);
    ctx.fill();
}

function drawSpark(ctx, size) {
    const s = size * 0.75;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * 0.55, 0);
    ctx.lineTo(0, s);
    ctx.lineTo(-s * 0.55, 0);
    ctx.closePath();
    ctx.fill();
}

export function burst({ x = 0.5, y = 0.45, count = 65, hearts = true } = {}) {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90;';
    document.body.appendChild(canvas);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = x * w;
    const originY = y * h;
    const particles = Array.from({ length: count }, (_, i) => {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.65;
        const speed = 4 + Math.random() * 10;
        const kind = hearts && i % 4 === 0 ? 'heart' : i % 5 === 0 ? 'spark' : 'slip';
        return {
            x: originX + (Math.random() - 0.5) * 28,
            y: originY + (Math.random() - 0.5) * 18,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2.5,
            size: kind === 'heart' ? 7 + Math.random() * 5 : 6 + Math.random() * 6,
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.25,
            color: COLORS[i % COLORS.length],
            kind,
            life: 1,
            decay: 0.011 + Math.random() * 0.008,
        };
    });

    let rafId = 0;
    const tick = () => {
        ctx.clearRect(0, 0, w, h);
        let alive = false;

        for (const p of particles) {
            if (p.life <= 0) continue;
            alive = true;
            p.vx *= 0.985;
            p.vy = p.vy * 0.985 + 0.28;
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vr;
            p.life -= p.decay;

            ctx.save();
            ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.35));
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;

            if (p.kind === 'heart') {
                drawHeart(ctx, p.size);
            } else if (p.kind === 'spark') {
                drawSpark(ctx, p.size);
            } else {
                ctx.fillRect(-p.size * 0.55, -p.size * 0.28, p.size * 1.1, p.size * 0.56);
            }
            ctx.restore();
        }

        if (alive) {
            rafId = requestAnimationFrame(tick);
        } else {
            cancelAnimationFrame(rafId);
            canvas.remove();
        }
    };

    rafId = requestAnimationFrame(tick);
}
