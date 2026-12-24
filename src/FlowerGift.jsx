import { useState } from 'react';
import { flowerGift } from './content';
import { Sparkle } from './Ornaments';
import { burst } from './confetti';

const PETALS = [
    { left: '8%', delay: '0s', dur: '11s', size: '16px', tone: 'blush' },
    { left: '20%', delay: '-3.5s', dur: '13s', size: '12px', tone: 'crimson' },
    { left: '34%', delay: '-6s', dur: '10s', size: '14px', tone: 'ivory' },
    { left: '52%', delay: '-2s', dur: '12s', size: '15px', tone: 'gold' },
    { left: '68%', delay: '-7.5s', dur: '11.5s', size: '13px', tone: 'blush' },
    { left: '82%', delay: '-4s', dur: '14s', size: '16px', tone: 'crimson' },
    { left: '92%', delay: '-8.5s', dur: '10.5s', size: '12px', tone: 'ivory' },
];

export default function FlowerGift({ onContinue }) {
    const [leaving, setLeaving] = useState(false);

    const handleContinue = (e) => {
        if (leaving) return;
        setLeaving(true);
        const r = e.currentTarget.getBoundingClientRect();
        burst({
            x: (r.left + r.width / 2) / window.innerWidth,
            y: (r.top + r.height / 2) / window.innerHeight,
            count: 75,
            hearts: true,
        });
        setTimeout(() => onContinue(), 480);
    };

    return (
        <div
            className={`flower-gate ${leaving ? 'is-leaving' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="flower-title"
        >
            <div className="flower-petals" aria-hidden="true">
                {PETALS.map((p, idx) => (
                    <span
                        key={idx}
                        className={`flower-petal tone-${p.tone}`}
                        style={{
                            left: p.left,
                            animationDelay: p.delay,
                            animationDuration: p.dur,
                            width: p.size,
                            height: p.size,
                        }}
                    />
                ))}
            </div>

            <article className="flower-card">
                <Sparkle className="flower-s1" />
                <Sparkle className="flower-s2" />

                <figure className="flower-frame">
                    <img src={flowerGift.img} alt={flowerGift.alt} />
                </figure>

                <div className="flower-body">
                    <p className="ticket-kind">{flowerGift.kicker}</p>
                    <h1 id="flower-title" className="flower-title">
                        {flowerGift.title}
                    </h1>
                    <p className="flower-note">{flowerGift.note}</p>
                    <p className="flower-sign">&mdash; {flowerGift.sign}</p>

                    <button type="button" className="flower-continue-btn" onClick={handleContinue} disabled={leaving}>
                        {flowerGift.cta}
                    </button>
                </div>
            </article>
        </div>
    );
}
