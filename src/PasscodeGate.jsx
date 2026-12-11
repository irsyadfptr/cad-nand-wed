import { useEffect, useState } from 'react';
import { PeekingCat, Sparkle } from './Ornaments';
import { burst } from './confetti';

const PASSCODE = '2512';

export default function PasscodeGate({ onUnlock }) {
    const [digits, setDigits] = useState('');
    const [error, setError] = useState(false);
    const [unlocking, setUnlocking] = useState(false);
    const [showHint, setShowHint] = useState(false);

    const submitDigit = (d) => {
        if (unlocking) return;
        setError(false);
        setDigits((prev) => {
            if (prev.length >= 4) return prev;
            const next = prev + d;
            if (next.length === 4) {
                if (next === PASSCODE) {
                    setUnlocking(true);
                    burst({ x: 0.5, y: 0.45, count: 80, hearts: true });
                    setTimeout(() => onUnlock(), 650);
                } else {
                    setError(true);
                    setTimeout(() => {
                        setDigits('');
                        setError(false);
                    }, 620);
                }
            }
            return next;
        });
    };

    const backspace = () => {
        if (unlocking) return;
        setError(false);
        setDigits((prev) => prev.slice(0, -1));
    };

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key >= '0' && e.key <= '9') {
                e.preventDefault();
                submitDigit(e.key);
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                backspace();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [unlocking]);

    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

    return (
        <div className={`gate ${unlocking ? 'is-unlocking' : ''}`} role="dialog" aria-modal="true" aria-labelledby="gate-title">
            <Sparkle className="gate-s1" />
            <Sparkle className="gate-s2" />

            <div className="gate-card">
                <PeekingCat tone="red" className="gate-cat-left" />
                <PeekingCat className="gate-cat-right" />

                <p className="ticket-kind">Admit Two &middot; Private Entry</p>
                <h1 id="gate-title" className="gate-title">
                    Nand <span>&amp;</span> Cad
                </h1>
                <p className="gate-sub">Enter our 4-digit secret code to open your anniversary gift.</p>

                <div className={`gate-dots ${error ? 'is-error' : ''} ${unlocking ? 'is-ok' : ''}`} aria-live="polite">
                    {[0, 1, 2, 3].map((i) => (
                        <div key={i} className={`gate-slot ${digits.length > i ? 'is-filled' : ''}`}>
                            <span>{digits[i] ? digits[i] : ''}</span>
                        </div>
                    ))}
                </div>

                <p className="gate-feedback" aria-live="polite">
                    {unlocking
                        ? 'Welcome in, Nand.'
                        : error
                          ? 'Wrong code — the cats are judging you.'
                          : showHint
                            ? 'Hint: Our wedding day (DDMM)'
                            : '\u00A0'}
                </p>

                <div className="gate-pad" role="group" aria-label="Passcode keypad">
                    {keys.map((k) => (
                        <button key={k} type="button" className="gate-key" onClick={() => submitDigit(k)}>
                            {k}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="gate-key gate-key-aux"
                        onClick={() => setShowHint((h) => !h)}
                        aria-pressed={showHint}
                    >
                        Hint
                    </button>
                    <button type="button" className="gate-key" onClick={() => submitDigit('0')}>
                        0
                    </button>
                    <button type="button" className="gate-key gate-key-aux" onClick={backspace} aria-label="Delete last digit">
                        ⌫
                    </button>
                </div>
            </div>
        </div>
    );
}
