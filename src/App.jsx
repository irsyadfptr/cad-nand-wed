import { useEffect, useMemo, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WEDDING_DATE, names, hero, quiz, prizes, giftNote } from './content';
import { PeekingCat, SittingCat, Rosette, Sparkle, PawTrail, Fish, Yarn } from './Ornaments';
import { MeetTheCats, LoveEnvelopes, RunTrailLog, Moments, Catastrophes, Numbers, CatWalk, Finale, Lightbox, Tilt } from './Sections';
import PasscodeGate from './PasscodeGate';
import PaperShader from './PaperShader';
import { burst } from './confetti';
import useParallax from './useParallax';

const DAY = 86400000;
const pad = (n, len) => String(n).padStart(len, '0');

function useNow(interval = 1000) {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), interval);
        return () => clearInterval(id);
    }, [interval]);
    return now;
}

function anniversaryInfo(now) {
    const wedding = new Date(WEDDING_DATE);
    const daysTogether = Math.floor((now - wedding) / DAY) + 1; // the wedding day is day 1
    const thisYear = new Date(wedding);
    thisYear.setFullYear(now.getFullYear());
    const sameDay =
        now.getFullYear() > wedding.getFullYear() && now.getMonth() === wedding.getMonth() && now.getDate() === wedding.getDate();
    let next = thisYear;
    if (now > thisYear && !sameDay) next = new Date(new Date(thisYear).setFullYear(now.getFullYear() + 1));
    const years = next.getFullYear() - wedding.getFullYear();
    const diff = Math.max(0, next - now);
    return {
        daysTogether,
        sameDay,
        years,
        next,
        left: {
            days: Math.floor(diff / DAY),
            hours: Math.floor((diff % DAY) / 3600000),
            minutes: Math.floor((diff % 3600000) / 60000),
            seconds: Math.floor((diff % 60000) / 1000),
        },
    };
}

const ordinal = (n) => {
    const words = ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
    return words[n] || `${n}th`;
};

function Hero() {
    const now = useNow();
    const a = anniversaryInfo(now);
    const nextLabel = a.next.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    return (
        <header className="hero">
            <div className="scene">
                <div className="scene-glow" data-speed="0.06" aria-hidden="true" />
                <p className="scene-tag" data-speed="0.1">{hero.kicker}</p>
                <h1 className="scene-type" data-speed="0.16">
                    <span className="name">
                        {names.her}
                        <SittingCat tone="red" className="name-cat" />
                    </span>
                    <span className="amp">&amp;</span>
                    <span className="name">
                        {names.him}
                        <SittingCat flip className="name-cat" />
                    </span>
                </h1>

                <Sparkle className="s1" data-speed="0.06" />
                <Sparkle className="s2" data-speed="-0.1" />
                <Sparkle className="s3" data-speed="-0.12" />
                <Sparkle className="s4" data-speed="0.08" />
                <div className="float f1" data-speed="-0.14"><Fish /></div>
                <div className="float f2" data-speed="-0.08"><Yarn /></div>
                <div className="float f3" data-speed="0.06"><Rosette /></div>

                <img className="scene-couple" src={hero.cutout} alt={`${names.her} and ${names.him} laughing together`} data-speed="0.04" />
            </div>

            <article className="ticket hero-ticket">
                <PeekingCat className="peek-hero" />
                <PeekingCat tone="red" className="peek-hero-2" />
                <div className="hero-body">
                    <p className="ticket-kind">Our anniversary</p>
                    <p className="ticket-show">Three years of us</p>
                    <p className="hero-line">{hero.line}</p>
                    <div className="serial">
                        <span className="serial-label">Day</span>
                        <span className="serial-num">{a.daysTogether.toLocaleString('en-GB')}</span>
                        <span className="serial-label">of being married to you, since 25 December 2023</span>
                    </div>
                </div>

                <div className="stub">
                    {a.sameDay ? (
                        <>
                            <p className="stub-big">Today</p>
                            <p className="stub-small">Happy {ordinal(a.years)} anniversary, {names.her}.</p>
                        </>
                    ) : (
                        <>
                            <p className="stub-big">{a.left.days}</p>
                            <p className="stub-small">
                                days to our {ordinal(a.years)} anniversary
                                <br />
                                {nextLabel}
                            </p>
                            <p className="stub-clock" aria-label="Hours, minutes and seconds left">
                                {pad(a.left.hours, 2)}:{pad(a.left.minutes, 2)}:{pad(a.left.seconds, 2)}
                            </p>
                        </>
                    )}
                </div>
            </article>
            <a className="scroll-cue" href="#meet">
                Meet the cats
            </a>
        </header>
    );
}

function FeedTheCats({ onOpen, onReplay, opened }) {
    const [step, setStep] = useState(opened ? quiz.length : 0);
    const [wrong, setWrong] = useState(null);
    const [solved, setSolved] = useState(false);
    const [splash, setSplash] = useState(0);
    const done = step >= quiz.length;
    const fishCount = done ? quiz.length : step + (solved ? 1 : 0);

    const pick = (i) => {
        if (solved) return;
        if (i === quiz[step].answer) {
            setWrong(null);
            setSolved(true);
            setSplash((n) => n + 1);
        } else {
            setWrong(i);
        }
    };

    const advance = () => {
        setSolved(false);
        setWrong(null);
        setStep((s) => s + 1);
    };

    const replay = () => {
        setStep(0);
        setWrong(null);
        setSolved(false);
        setSplash(0);
        onReplay();
    };

    const handleUnlockPrize = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        burst({
            x: (r.left + r.width / 2) / window.innerWidth,
            y: (r.top + r.height / 2) / window.innerHeight,
            count: 60,
            hearts: true,
        });
        onOpen();
    };

    const current = quiz[step];
    const mood = done ? 'Full and very happy' : fishCount >= 3 ? 'Purring' : fishCount >= 1 ? 'Interested' : 'Hungry';

    return (
        <section className="feed" aria-labelledby="feed-title">
            <h2 id="feed-title" className="section-title">
                Feed the cats
            </h2>
            <p className="section-intro">Every right answer drops a fish in the bowl. Four fish and the cats will unlock your anniversary prize.</p>

            <div className="feeder">
                <div className="feeder-stage" aria-live="polite">
                    <SittingCat tone="red" className={`feeder-cat ${splash ? 'is-happy' : ''}`} key={`l${splash}`} />
                    <div className="bowl-wrap">
                        <div className="bowl-fish">
                            {quiz.map((_, i) => (
                                <Fish key={i} className={i < fishCount ? 'is-in' : 'is-empty'} />
                            ))}
                        </div>
                        <svg className="bowl" viewBox="0 0 200 72" aria-hidden="true">
                            <g className="pc-back">
                                <ellipse className="bowl-inner" cx="100" cy="13" rx="92" ry="8" />
                                <path className="bowl-rim pc-cut" d="M8 12 H192" />
                            </g>
                            <g className="pc-mid">
                                <path className="bowl-body pc-cut" d="M8 12 H192 C186 52 160 68 100 68 C40 68 14 52 8 12 Z" />
                            </g>
                            <g className="pc-front">
                                <path className="bowl-band pc-cut" d="M18 32 H182 C176 47 166 56 154 60 H46 C34 56 24 47 18 32 Z" />
                                <path className="bowl-fish-mark pc-cut" d="M88 46 C94 38 106 38 111 46 C106 54 94 54 88 46 Z M110 46 L118 40 L116 46 L118 52 Z" />
                            </g>
                        </svg>
                        <p className="feeder-mood">
                            {fishCount} of {quiz.length} fish. Mood: {mood}
                        </p>
                    </div>
                    <SittingCat flip className={`feeder-cat ${splash ? 'is-happy' : ''}`} key={`r${splash}`} />
                    {splash > 0 && (
                        <svg className="feeder-heart" key={`h${splash}`} viewBox="0 0 24 22" aria-hidden="true">
                            <path d="M12 21 C 4 14 0 10 0 6 A6 6 0 0 1 12 4 A6 6 0 0 1 24 6 C24 10 20 14 12 21Z" />
                        </svg>
                    )}
                </div>

                {!done ? (
                    <div className="question" key={step}>
                        <p className="question-count">
                            Question {step + 1} of {quiz.length}
                        </p>
                        <p className="question-text">{current.q}</p>
                        <div className="options">
                            {current.options.map((o, i) => {
                                const isCorrect = solved && i === current.answer;
                                return (
                                    <button
                                        key={o}
                                        type="button"
                                        className={`option ${wrong === i ? 'is-wrong' : ''} ${isCorrect ? 'is-correct' : ''}`}
                                        onClick={() => pick(i)}
                                        disabled={wrong === i || solved}
                                    >
                                        {o}
                                        {wrong === i && <span className="option-note">The cats disagree. Try again.</span>}
                                    </button>
                                );
                            })}
                        </div>
                        {solved && (
                            <div className="quiz-reply" role="status" aria-live="polite">
                                <p className="quiz-reply-text">{current.correctNote}</p>
                                <button type="button" className="quiz-next-btn" onClick={advance}>
                                    {step + 1 < quiz.length ? 'Next question →' : 'All 4 fish fed →'}
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="question done">
                        <p className="question-text">Four fish. The cats are full and you know us by heart.</p>
                        {!opened ? (
                            <button type="button" className="redeem" onClick={handleUnlockPrize}>
                                Unlock your prize
                            </button>
                        ) : (
                            <button type="button" className="replay-btn" onClick={replay}>
                                Replay quiz
                            </button>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}

function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    let cy = y;
    for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxWidth && line) {
            ctx.fillText(line, x, cy);
            line = words[i];
            cy += lineHeight;
        } else {
            line = test;
        }
    }
    if (line) ctx.fillText(line, x, cy);
    return cy;
}

async function downloadVoucherPng(prize) {
    const W = 1200;
    const H = 680;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Warm ivory backdrop
    ctx.fillStyle = '#FBF7F2';
    ctx.fillRect(0, 0, W, H);

    // Blush paper-cut card body
    ctx.save();
    ctx.shadowColor = 'rgba(43, 22, 34, 0.16)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 28);
    ctx.fillStyle = '#FBE3E5';
    ctx.fill();
    ctx.restore();

    // Dashed crimson craft border
    ctx.save();
    drawRoundedRect(ctx, 64, 64, W - 128, H - 128, 20);
    ctx.strokeStyle = 'rgba(198, 46, 71, 0.35)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.stroke();
    ctx.restore();

    // Left artwork card
    const artX = 104;
    const artY = 132;
    const artSize = 376;
    ctx.save();
    ctx.shadowColor = 'rgba(43, 22, 34, 0.18)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;
    drawRoundedRect(ctx, artX, artY, artSize, artSize, 20);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.restore();

    try {
        const img = await new Promise((resolve, reject) => {
            const el = new Image();
            el.crossOrigin = 'anonymous';
            el.onload = () => resolve(el);
            el.onerror = reject;
            el.src = prize.img;
        });
        ctx.save();
        drawRoundedRect(ctx, artX + 14, artY + 14, artSize - 28, artSize - 28, 14);
        ctx.clip();
        ctx.drawImage(img, artX + 14, artY + 14, artSize - 28, artSize - 28);
        ctx.restore();
    } catch {
        // Fallback if image cannot be drawn
    }

    // Right column typography
    const tx = 532;
    const maxW = 556;
    ctx.fillStyle = '#C62E47';
    ctx.font = '700 22px "Big Shoulders Display", system-ui, sans-serif';
    ctx.fillText('OFFICIAL ANNIVERSARY VOUCHER  ·  #2512-03', tx, 178);

    ctx.fillStyle = '#251624';
    ctx.font = '900 66px "Big Shoulders Display", system-ui, sans-serif';
    const titleEndY = wrapCanvasText(ctx, prize.title.toUpperCase(), tx, 250, maxW, 68);

    ctx.fillStyle = '#5C3A4B';
    ctx.font = '500 24px "Newsreader", Georgia, serif';
    ctx.fillText('Redeemed by Nand  ·  Paid in full by Cad  ·  Valid forever', tx, titleEndY + 46);

    // Quote box
    const qY = titleEndY + 84;
    drawRoundedRect(ctx, tx, qY, maxW, 134, 12);
    ctx.fillStyle = 'rgba(255, 253, 249, 0.85)';
    ctx.fill();
    ctx.fillStyle = '#C62E47';
    ctx.fillRect(tx, qY, 6, 134);

    ctx.fillStyle = '#3D2837';
    ctx.font = 'italic 24px "Newsreader", Georgia, serif';
    const quoteEndY = wrapCanvasText(ctx, `“${giftNote.line}”`, tx + 24, qY + 42, maxW - 44, 34);
    ctx.fillStyle = '#C62E47';
    ctx.font = '700 22px "Newsreader", Georgia, serif';
    ctx.fillText(`— ${giftNote.sign}`, tx + 24, quoteEndY + 34);

    // Crimson + gold wax seal in bottom-right corner
    ctx.save();
    ctx.translate(W - 134, H - 134);
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fillStyle = '#C62E47';
    ctx.fill();
    ctx.strokeStyle = '#D4A359';
    ctx.lineWidth = 4;
    ctx.setLineDash([7, 5]);
    ctx.stroke();
    ctx.fillStyle = '#FFFDF9';
    ctx.font = '900 30px "Big Shoulders Display", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('3RD', 0, 2);
    ctx.restore();

    // Footer date mark
    ctx.fillStyle = '#7A5768';
    ctx.font = '700 20px "Big Shoulders Display", system-ui, sans-serif';
    ctx.fillText('NAND & CAD  ·  25 DECEMBER 2026', 104, H - 96);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nand-cad-voucher-${prize.id}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PrizePicker({ open, shouldScroll, claimedId, onClaim, onChangePick }) {
    const ref = useRef(null);
    const [pendingId, setPendingId] = useState(null);
    const [scamRevealed, setScamRevealed] = useState(Boolean(claimedId));
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (open && shouldScroll) ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, [open, shouldScroll]);

    useEffect(() => {
        if (claimedId) setScamRevealed(true);
    }, [claimedId]);

    useEffect(() => {
        if (!open) setScamRevealed(false);
    }, [open]);

    const claimedPrize = prizes.find((p) => p.id === claimedId) || null;
    const pendingPrize = prizes.find((p) => p.id === pendingId) || null;

    const confirmClaim = (e) => {
        if (!pendingPrize) return;
        const r = e.currentTarget.getBoundingClientRect();
        burst({
            x: (r.left + r.width / 2) / window.innerWidth,
            y: (r.top + r.height / 2) / window.innerHeight,
            count: 100,
            hearts: true,
        });
        onClaim(pendingPrize.id);
        setPendingId(null);
    };

    const handleSaveVoucher = async () => {
        if (!claimedPrize) return;
        await downloadVoucherPng(claimedPrize);
        setSaved(true);
        setTimeout(() => setSaved(false), 2400);
    };

    return (
        <section ref={ref} className={`prize-section ${open ? 'is-open' : ''}`} aria-labelledby="prize-title">
            <h2 id="prize-title" className="section-title">
                Pick your anniversary prize
            </h2>
            <p className="section-intro">
                {!open
                    ? 'Feed the cats four fish above to unwrap your 3rd-anniversary gift.'
                    : claimedPrize
                      ? 'Your official voucher is stamped and ready to save.'
                      : !scamRevealed
                        ? 'Surprise! Your anniversary ticket is ready to open.'
                        : 'A tiny plot twist before you unwrap…'}
            </p>

            {!open ? (
                <div className="gift-locked" aria-label="A wrapped anniversary gift">
                    <div className="gift-ribbon-v" aria-hidden="true" />
                    <div className="gift-ribbon-h" aria-hidden="true" />
                    <div className="gift-seal">3RD</div>
                    <p>Wrapped up until the cats have had four fish.</p>
                </div>
            ) : !claimedPrize && !scamRevealed ? (
                <div className="mangkunegarun-teaser">
                    <p className="mangkunegarun-teaser-kicker">Official Race Entry &middot; Solo</p>
                    <h3>Mangkunegarun</h3>
                    <p className="mangkunegarun-teaser-sub">Admit One &middot; 3rd Anniversary Surprise</p>
                    <button type="button" className="open-ticket-btn" onClick={() => setScamRevealed(true)}>
                        Open Ticket
                    </button>
                </div>
            ) : !claimedPrize ? (
                <>
                    <div className="scam-ticket">
                        <div className="scam-stub" aria-hidden="true">
                            <span className="scam-stub-kicker">Race Entry &middot; Solo</span>
                            <strong className="scam-stub-title">Mangkunegarun</strong>
                            <span className="scam-stamp">SCAMMED</span>
                        </div>
                        <div className="scam-copy">
                            <p className="ticket-kind">Plot twist</p>
                            <p>
                                This was supposed to be a ticket to <strong>Mangkunegarun</strong>, but Cad got scammed. So instead, you can choose between these three — Cad is buying.
                            </p>
                        </div>
                    </div>

                    <div className="prize-grid">
                        {prizes.map((p) => {
                            const selected = pendingId === p.id;
                            return (
                                <Tilt key={p.id} className={`prize-card ${selected ? 'is-selected' : ''}`} max={8}>
                                    <div className="prize-art">
                                        <span className="prize-badge">{p.badge}</span>
                                        <img src={p.img} alt={p.alt} loading="lazy" />
                                    </div>
                                    <div className="prize-body">
                                        <p className="ticket-kind">{p.tag}</p>
                                        <h3>{p.title}</h3>
                                        <p>{p.pitch}</p>
                                        <button
                                            type="button"
                                            className={`prize-pick-btn ${selected ? 'is-active' : ''}`}
                                            onClick={() => setPendingId(p.id)}
                                            aria-pressed={selected}
                                        >
                                            {selected ? 'Selected!' : 'Pick this gift'}
                                        </button>
                                    </div>
                                </Tilt>
                            );
                        })}
                    </div>

                    {pendingPrize && (
                        <div className="prize-confirm" role="region" aria-live="polite">
                            <div>
                                <p className="ticket-kind">Ready to lock it in?</p>
                                <p className="prize-confirm-title">
                                    Claim <strong>{pendingPrize.title}</strong> as your 3rd anniversary gift?
                                </p>
                            </div>
                            <button type="button" className="redeem" onClick={confirmClaim}>
                                Yes, claim my gift!
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <article className="ticket voucher" aria-live="polite">
                    <PeekingCat className="peek-hero" />
                    <PeekingCat tone="red" className="peek-hero-2" />

                    <div className="voucher-main">
                        <div className="voucher-art">
                            <img src={claimedPrize.img} alt={claimedPrize.alt} />
                        </div>
                        <div className="voucher-copy">
                            <p className="ticket-kind">Official Anniversary Voucher &middot; #2512-03</p>
                            <h3>{claimedPrize.title}</h3>
                            <p className="voucher-meta">Redeemed by Nand &middot; Paid in full by Cad &middot; Valid forever</p>
                            <blockquote className="voucher-note">
                                “{giftNote.line}” <span>&mdash; {giftNote.sign}</span>
                            </blockquote>
                        </div>
                    </div>

                    <div className="voucher-actions">
                        <button type="button" className="save-voucher-btn" onClick={handleSaveVoucher}>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z" />
                            </svg>
                            {saved ? 'Voucher Saved!' : 'Save Voucher'}
                        </button>
                        <button
                            type="button"
                            className="change-pick-btn"
                            onClick={() => {
                                setPendingId(null);
                                setScamRevealed(true);
                                onChangePick();
                            }}
                        >
                            Change my pick
                        </button>
                    </div>
                </article>
            )}
        </section>
    );
}

function MusicToggle({ playing, onToggle }) {
    const label = playing ? 'Pause our song' : 'Play our song';
    return (
        <button type="button" className={`music ${playing ? 'is-playing' : ''}`} onClick={onToggle} aria-pressed={playing} aria-label={label}>
            <span className="music-dot" aria-hidden="true" />
            <svg className="music-icon" viewBox="0 0 24 24" aria-hidden="true">
                {playing ? (
                    <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
                ) : (
                    <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
                )}
            </svg>
            <span className="music-label">{label}</span>
        </button>
    );
}

function AnniversaryPage() {
    const [opened, setOpened] = useState(() => {
        try {
            return localStorage.getItem('nand-cad-prize-unlocked-v2') === '1';
        } catch {
            return false;
        }
    });
    const [claimedId, setClaimedId] = useState(() => {
        try {
            return localStorage.getItem('nand-cad-prize-pick-v2') || '';
        } catch {
            return '';
        }
    });
    const [justOpened, setJustOpened] = useState(false);
    const [lightbox, setLightbox] = useState({ items: [], index: null });

    useEffect(() => {
        const t = setTimeout(() => ScrollTrigger.refresh(), 250);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        if (!anniversaryInfo(new Date()).sameDay) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const t1 = setTimeout(() => burst({ x: 0.25, y: 0.35, count: 55, hearts: true }), 450);
        const t2 = setTimeout(() => burst({ x: 0.75, y: 0.35, count: 55, hearts: true }), 900);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    const audio = useMemo(() => {
        const a = new Audio('bg-music.mp3');
        a.loop = true;
        return a;
    }, []);
    const [playing, setPlaying] = useState(false);
    useEffect(() => () => audio.pause(), [audio]);

    const toggleMusic = () => {
        if (playing) {
            audio.pause();
            setPlaying(false);
        } else {
            audio.play().catch(() => {});
            setPlaying(true);
        }
    };

    const handleUnlockPrize = () => {
        setOpened(true);
        setJustOpened(true);
        try {
            localStorage.setItem('nand-cad-prize-unlocked-v2', '1');
        } catch {}
    };

    const handleClaimPrize = (id) => {
        setClaimedId(id);
        try {
            localStorage.setItem('nand-cad-prize-pick-v2', id);
        } catch {}
    };

    const handleChangePick = () => {
        setClaimedId('');
        try {
            localStorage.removeItem('nand-cad-prize-pick-v2');
        } catch {}
    };

    const handleReplayQuiz = () => {
        setOpened(false);
        setClaimedId('');
        setJustOpened(false);
        try {
            localStorage.removeItem('nand-cad-prize-unlocked-v2');
            localStorage.removeItem('nand-cad-prize-pick-v2');
        } catch {}
    };

    const days = anniversaryInfo(new Date()).daysTogether;
    useParallax();

    return (
        <>
            <Hero />
            <main>
                <div id="meet">
                    <MeetTheCats />
                </div>
                <CatWalk tone="red" />
                <LoveEnvelopes />
                <PawTrail />
                <RunTrailLog />
                <PawTrail className="trail-right" />
                <Moments onOpenPhoto={(items, index) => setLightbox({ items, index })} />
                <Catastrophes onOpenPhoto={(items, index) => setLightbox({ items, index })} />
                <CatWalk reverse />
                <Numbers days={days} />
                <PawTrail />
                <FeedTheCats onOpen={handleUnlockPrize} onReplay={handleReplayQuiz} opened={opened} />
                <PrizePicker
                    open={opened}
                    shouldScroll={justOpened}
                    claimedId={claimedId}
                    onClaim={handleClaimPrize}
                    onChangePick={handleChangePick}
                />
            </main>
            <Finale her={names.her} him={names.him} />
            <MusicToggle playing={playing} onToggle={toggleMusic} />
            <Lightbox
                items={lightbox.items}
                index={lightbox.index}
                onClose={() => setLightbox({ items: [], index: null })}
                onNav={(index) => setLightbox((prev) => ({ ...prev, index }))}
            />
        </>
    );
}

export default function App() {
    const [unlocked, setUnlocked] = useState(() => {
        try {
            return sessionStorage.getItem('nand-cad-unlocked') === '1';
        } catch {
            return false;
        }
    });

    const handleUnlock = () => {
        setUnlocked(true);
        try {
            sessionStorage.setItem('nand-cad-unlocked', '1');
        } catch {}
    };

    return (
        <>
            <PaperShader />
            {unlocked ? <AnniversaryPage /> : <PasscodeGate onUnlock={handleUnlock} />}
        </>
    );
}
