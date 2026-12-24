import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cats, envelopes, trailLog, moments, bloopers, findNand, numbers } from './content';
import { CatFace, PeekingCat, SittingCat, WalkingCat, Paw, Sparkle, Yarn } from './Ornaments';
import { burst } from './confetti';

gsap.registerPlugin(ScrollTrigger);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Card that leans toward the pointer in 3D.
export function Tilt({ className = '', children, max = 10 }) {
    const ref = useRef(null);
    const move = (e) => {
        if (reduced() || e.pointerType === 'touch') return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        ref.current.style.setProperty('--ry', `${x * max}deg`);
        ref.current.style.setProperty('--rx', `${-y * max}deg`);
    };
    const leave = () => {
        ref.current.style.setProperty('--ry', '0deg');
        ref.current.style.setProperty('--rx', '0deg');
    };
    return (
        <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
            {children}
        </div>
    );
}

// Reusable tap-to-zoom Polaroid Lightbox with clean top-bar close button.
export function Lightbox({ items, index, onClose, onNav }) {
    useEffect(() => {
        if (index === null) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onNav((index + 1) % items.length);
            if (e.key === 'ArrowLeft') onNav((index - 1 + items.length) % items.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [index, items.length, onClose, onNav]);

    if (index === null) return null;
    const item = items[index];

    return (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.caption} onClick={onClose}>
            <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
                <div className="lightbox-top">
                    <span className="lightbox-count">
                        {index + 1} / {items.length}
                    </span>
                    <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close photo">
                        &times;
                    </button>
                </div>
                <img src={item.img} alt={item.alt} />
                <div className="lightbox-foot">
                    <p>{item.caption}</p>
                    <div className="lightbox-nav">
                        <button type="button" onClick={() => onNav((index - 1 + items.length) % items.length)} aria-label="Previous photo">
                            &larr;
                        </button>
                        <button type="button" onClick={() => onNav((index + 1) % items.length)} aria-label="Next photo">
                            &rarr;
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// A cat strolls across the page as you scroll past.
export function CatWalk({ tone = 'ink', reverse = false }) {
    const lane = useRef(null);
    const cat = useRef(null);
    useLayoutEffect(() => {
        if (reduced()) return;
        const tween = gsap.fromTo(
            cat.current,
            { x: reverse ? '100vw' : '-30vw' },
            {
                x: reverse ? '-30vw' : '100vw',
                ease: 'none',
                scrollTrigger: { trigger: lane.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            }
        );
        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [reverse]);
    return (
        <div ref={lane} className={`cat-lane ${reverse ? 'is-reverse' : ''}`} aria-hidden="true">
            <div ref={cat} className="cat-walker">
                <WalkingCat tone={tone} />
            </div>
        </div>
    );
}

export function MeetTheCats() {
    const ref = useRef(null);
    useLayoutEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.cat-card', {
                y: 32,
                opacity: 0,
                scale: 0.96,
                duration: 0.7,
                stagger: 0.16,
                ease: 'back.out(1.3)',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 80%',
                    once: true,
                },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="meet" ref={ref} className="meet" aria-labelledby="meet-title">
            <h2 id="meet-title" className="section-title">
                Meet the cats
            </h2>
            <p className="section-intro">Two cats, one house, three years. Neither of them will admit who started it.</p>
            <div className="meet-grid">
                {cats.map((c) => (
                    <Tilt key={c.name} className={`cat-card tone-${c.tone}`}>
                        <div className="ear-frame">
                            <img src={c.photo} alt={c.alt} loading="lazy" />
                            <CatFace tone={c.tone} className="cat-card-badge" />
                        </div>
                        <div className="cat-card-text">
                            <h3>{c.name}</h3>
                            <p className="cat-breed">{c.breed}</p>
                            <p className="cat-bio">{c.bio}</p>
                        </div>
                    </Tilt>
                ))}
            </div>
        </section>
    );
}

// "Three little notes": interactive sealed paper-cut envelopes Nand taps to unfold.
export function LoveEnvelopes() {
    const ref = useRef(null);
    const [openIds, setOpenIds] = useState({});
    const openedCount = Object.values(openIds).filter(Boolean).length;

    useLayoutEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.env-card', {
                y: 36,
                opacity: 0,
                duration: 0.7,
                stagger: 0.14,
                ease: 'back.out(1.25)',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 78%',
                    once: true,
                },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    const toggleEnvelope = (id, e) => {
        const willOpen = !openIds[id];
        setOpenIds((prev) => ({ ...prev, [id]: willOpen }));
        if (willOpen && !reduced()) {
            const r = e.currentTarget.getBoundingClientRect();
            burst({
                x: (r.left + r.width / 2) / window.innerWidth,
                y: (r.top + r.height / 2) / window.innerHeight,
                count: 24,
                hearts: true,
            });
        }
    };

    return (
        <section ref={ref} className="envelopes-section" aria-labelledby="notes-title">
            <h2 id="notes-title" className="section-title">
                Three little notes
            </h2>
            <p className="section-intro">Three sealed paper envelopes for three years of us. Tap each wax seal to open.</p>
            <p className="envelopes-progress" aria-live="polite">
                {openedCount === envelopes.length ? 'All 3 notes opened ♥' : `${openedCount} of ${envelopes.length} notes opened`}
            </p>
            <div className="envelopes-grid">
                {envelopes.map((env) => {
                    const isOpen = Boolean(openIds[env.id]);
                    return (
                        <article key={env.id} className={`env-card tone-${env.tone} ${isOpen ? 'is-open' : ''}`}>
                            <button
                                type="button"
                                className="env-front"
                                onClick={(e) => toggleEnvelope(env.id, e)}
                                aria-expanded={isOpen}
                            >
                                <span className="env-flap" aria-hidden="true" />
                                <span className="env-seal" aria-hidden="true">
                                    {env.seal}
                                </span>
                                <span className="env-meta">{env.tag}</span>
                                <strong className="env-prompt">{env.prompt}</strong>
                                <span className="env-action">{isOpen ? 'Fold note' : 'Tap to open'}</span>
                            </button>
                            {isOpen && (
                                <div className="env-letter">
                                    <h3>{env.title}</h3>
                                    <p>{env.body}</p>
                                    <p className="env-sign">&mdash; {env.sign}</p>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

// New section: Run & Trail Log (Strava-meets-scrapbook with scroll-drawn topographic route + Kudos burst).
export function RunTrailLog() {
    const ref = useRef(null);
    const routeRef = useRef(null);
    const [kudos, setKudos] = useState(3);
    const [given, setGiven] = useState(false);

    useLayoutEffect(() => {
        if (reduced()) return;
        const path = routeRef.current;
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

        const ctx = gsap.context(() => {
            gsap.to(path, {
                strokeDashoffset: 0,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 76%',
                    once: true,
                },
            });
            gsap.from('.trail-stat', {
                y: 18,
                opacity: 0,
                duration: 0.55,
                stagger: 0.09,
                ease: 'back.out(1.4)',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 74%',
                    once: true,
                },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    const giveKudos = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setKudos((k) => k + 1);
        setGiven(true);
        burst({
            x: (r.left + r.width / 2) / window.innerWidth,
            y: (r.top + r.height / 2) / window.innerHeight,
            count: 28,
            hearts: true,
        });
    };

    return (
        <section ref={ref} className="trail" aria-labelledby="trail-title">
            <h2 id="trail-title" className="section-title">
                {trailLog.title}
            </h2>
            <p className="section-intro">{trailLog.intro}</p>

            <div className="trail-card">
                <svg className="trail-topo" viewBox="0 0 600 400" aria-hidden="true">
                    <path d="M-40 120 Q 150 40, 310 140 T 640 110" />
                    <path d="M-40 200 Q 170 110, 330 210 T 640 180" />
                    <path d="M-40 280 Q 180 210, 340 290 T 640 260" />
                </svg>

                <div className="trail-grid">
                    <figure className="trail-art-frame">
                        <img className="trail-art-main" src={trailLog.art} alt={trailLog.artAlt} loading="lazy" />
                        {trailLog.badge && (
                            <img className="trail-sourdough-sticker" src={trailLog.badge} alt={trailLog.badgeAlt} loading="lazy" />
                        )}
                        <figcaption>Morning miles &amp; summit smiles &middot; Team Nand &amp; Cad</figcaption>
                    </figure>

                    <div className="trail-info">
                        <div className="trail-head">
                            <p className="ticket-kind">Run &amp; Trek Club &middot; Est. 2023</p>
                            <h3>{trailLog.routeTitle}</h3>
                        </div>

                        <div className="trail-map">
                            <svg className="trail-svg" viewBox="0 0 400 110" aria-hidden="true">
                                <path
                                    className="trail-track"
                                    d="M 24 82 C 85 82, 95 34, 150 42 C 205 50, 215 86, 265 62 C 315 38, 330 26, 376 30"
                                />
                                <path
                                    ref={routeRef}
                                    className="trail-route"
                                    d="M 24 82 C 85 82, 95 34, 150 42 C 205 50, 215 86, 265 62 C 315 38, 330 26, 376 30"
                                />
                                <circle className="trail-pin" cx="24" cy="82" r="6" />
                                <circle className="trail-pin" cx="150" cy="42" r="6" />
                                <circle className="trail-pin" cx="265" cy="62" r="6" />
                                <circle className="trail-pin is-finish" cx="376" cy="30" r="7" />
                            </svg>

                            <ul className="trail-checkpoints">
                                {trailLog.checkpoints.map((cp) => (
                                    <li key={cp.km}>
                                        <strong>{cp.km}</strong>
                                        <span>{cp.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="trail-stats">
                            {trailLog.stats.map((st) => (
                                <div key={st.label} className="trail-stat">
                                    <span className="trail-stat-label">{st.label}</span>
                                    <strong className="trail-stat-val">{st.value}</strong>
                                </div>
                            ))}
                        </div>

                        <div className="trail-foot">
                            <button type="button" className={`kudos-btn ${given ? 'is-given' : ''}`} onClick={giveKudos}>
                                <svg viewBox="0 0 24 22" aria-hidden="true">
                                    <path d="M12 21 C 4 14 0 10 0 6 A6 6 0 0 1 12 4 A6 6 0 0 1 24 6 C24 10 20 14 12 21Z" />
                                </svg>
                                Give Kudos
                                <span className="kudos-count">{kudos}</span>
                            </button>
                            <span className="trail-note">Next summit awaiting your vote below</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Moments({ onOpenPhoto }) {
    const gridRef = useRef(null);
    // three columns with clamped GSAP parallax so cards never drift into the heading
    const cols = [[], [], []];
    moments.forEach((m, i) => cols[i % 3].push({ ...m, i }));

    useLayoutEffect(() => {
        if (reduced()) return;
        const mm = gsap.matchMedia();
        mm.add('(min-width: 821px)', () => {
            const shifts = [14, -18, 22];
            const elCols = gridRef.current?.querySelectorAll('.moment-col') || [];
            elCols.forEach((col, idx) => {
                gsap.fromTo(
                    col,
                    { y: -shifts[idx] * 0.4 },
                    {
                        y: shifts[idx],
                        ease: 'none',
                        scrollTrigger: {
                            trigger: gridRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.7,
                        },
                    }
                );
            });
        });
        return () => mm.revert();
    }, []);

    return (
        <section className="moments" aria-labelledby="moments-title">
            <h2 id="moments-title" className="section-title">
                Purr-fect moments
            </h2>
            <p className="section-intro">Three years of the good stuff, sweet and silly in equal parts. Tap any photo to take a closer look.</p>
            <div ref={gridRef} className="moment-cols">
                {cols.map((col, c) => (
                    <div key={c} className="moment-col">
                        {col.map((m) => (
                            <figure key={m.img} className={`moment r${m.i % 4}`}>
                                {m.i % 4 === 1 && <PeekingCat tone={m.i % 8 === 1 ? 'red' : 'ink'} className="moment-peek" />}
                                {m.i === 6 && <Paw className="moment-paw" />}
                                <button type="button" className="photo-trigger" onClick={() => onOpenPhoto(moments, m.i)}>
                                    <img src={m.img} alt={m.alt} loading="lazy" />
                                </button>
                                <figcaption>{m.caption}</figcaption>
                            </figure>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
}

function FindNand() {
    const [state, setState] = useState({ found: false, misses: 0, mark: null });
    const click = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const d = Math.hypot((x - findNand.x) * (r.width / r.height), y - findNand.y);
        if (d < findNand.radius) {
            setState((s) => ({ ...s, found: true, mark: null }));
            burst({
                x: (r.left + r.width * findNand.x) / window.innerWidth,
                y: (r.top + r.height * findNand.y) / window.innerHeight,
                count: 55,
                hearts: true,
            });
        } else {
            setState((s) => ({ ...s, misses: s.misses + 1, mark: { x, y } }));
        }
    };
    const hints = ['Not there. Try again.', 'Warmer. Look for glasses.', 'She is behind the tiny houses, on the right.'];
    return (
        <figure className="find-nand">
            <button type="button" className={`find-photo ${state.found ? 'is-found' : ''}`} onClick={click} disabled={state.found} aria-label="Tap where you think Nand is">
                <img src={findNand.img} alt={findNand.alt} loading="lazy" />
                {state.mark && !state.found && <span className="find-miss" style={{ left: `${state.mark.x * 100}%`, top: `${state.mark.y * 100}%` }} />}
                {state.found && <span className="find-ring" style={{ left: `${findNand.x * 100}%`, top: `${findNand.y * 100}%` }} />}
            </button>
            <figcaption aria-live="polite">
                <strong>Find Nand</strong>
                <span>
                    {state.found ? findNand.found : state.misses ? hints[Math.min(state.misses - 1, hints.length - 1)] : 'Tap where you think she is.'}
                </span>
            </figcaption>
            <PeekingCat tone="red" className="find-peek" />
        </figure>
    );
}

export function Catastrophes({ onOpenPhoto }) {
    return (
        <section className="bloopers" aria-labelledby="bloopers-title">
            <h2 id="bloopers-title" className="section-title">
                Cat-astrophes
            </h2>
            <p className="section-intro">The photos we were told to delete. We did not.</p>
            <div className="board">
                <FindNand />
                {bloopers.map((b, i) => (
                    <Tilt key={b.img} className={`polaroid p${i % 4}`} max={14}>
                        <button type="button" className="photo-trigger" onClick={() => onOpenPhoto(bloopers, i)}>
                            <img src={b.img} alt={b.alt} loading="lazy" />
                        </button>
                        <p>{b.caption}</p>
                    </Tilt>
                ))}
                <Yarn className="board-yarn" />
            </div>
        </section>
    );
}

export function Numbers({ days }) {
    const ref = useRef(null);
    const all = [{ value: days.toLocaleString('en-GB'), label: 'days married, and counting', live: true }, ...numbers];

    useLayoutEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.number-list li', {
                y: 24,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                ease: 'back.out(1.3)',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 82%',
                    once: true,
                },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} className="numbers" aria-labelledby="numbers-title">
            <h2 id="numbers-title" className="section-title">
                Three years in numbers
            </h2>
            <ul className="number-list">
                {all.map((n) => (
                    <li key={n.label} className={n.live ? 'is-live' : ''}>
                        <span className="number-value">{n.value}</span>
                        <span className="number-label">{n.label}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function Finale({ her, him }) {
    const popHearts = (e) => {
        if (reduced()) return;
        const r = e.currentTarget.getBoundingClientRect();
        burst({
            x: (r.left + r.width / 2) / window.innerWidth,
            y: (r.top + r.height / 2) / window.innerHeight,
            count: 35,
            hearts: true,
        });
    };

    return (
        <footer className="finale">
            <Sparkle className="fin-s1" />
            <Sparkle className="fin-s2" />
            <p className="finale-kicker">25 December 2026</p>
            <p className="finale-title">
                Happy 3rd anniversary, <span>{her}</span>
            </p>
            <div className="finale-cats" aria-hidden="true">
                <SittingCat tone="red" />
                <svg className="orn footer-heart" viewBox="0 0 26 24" aria-hidden="true">
                    <g className="pc-back">
                        <path className="heart-back pc-cut" d="M13 22 C 4 14.5 0 10 0 6 A6.5 6.5 0 0 1 13 4 A6.5 6.5 0 0 1 26 6 C26 10 22 14.5 13 22Z" />
                    </g>
                    <g className="pc-front">
                        <path className="heart-front pc-cut" d="M13 18.5 C 7.5 13.5 5 10.5 5 7.5 A4 4 0 0 1 13 6.2 A4 4 0 0 1 21 7.5 C21 10.5 18.5 13.5 13 18.5Z" />
                    </g>
                </svg>
                <SittingCat flip />
            </div>
            <p className="finale-sign">
                Here is to nine more lives together.
                <br />
                Love, {him}
            </p>

            <button type="button" className="finale-ps" onClick={popHearts}>
                <span className="finale-ps-kicker">P.S.</span>
                <strong className="finale-ps-q">Where is your present?</strong>
                <span className="finale-ps-a">Lol. Just kidding. Happy Anniversary, sayang.</span>
            </button>
        </footer>
    );
}
