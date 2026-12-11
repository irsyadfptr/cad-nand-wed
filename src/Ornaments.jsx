// Layered paper-cut ornaments: stacked cardstock planes, exposed cut-paper edges, and shallow tactile depth.
// All are decorative: aria-hidden, colors come from CSS tokens.

export function PeekingCat({ tone = 'ink', className = '' }) {
    return (
        <svg className={`orn cat cat-${tone} ${className}`} viewBox="0 0 120 74" aria-hidden="true">
            {/* Layer 0: back cardstock ears & silhouette */}
            <g className="pc-back">
                <polygon className="cat-fur-back pc-cut" points="27,36 30,2 55,22" />
                <polygon className="cat-fur-back pc-cut" points="65,22 90,2 93,36" />
            </g>
            {/* Layer 1: cut-paper inner ear inlays */}
            <g className="pc-mid">
                <polygon className="cat-ear pc-cut" points="33,27 34,11 47,22" />
                <polygon className="cat-ear pc-cut" points="73,22 86,11 87,27" />
                {/* Main head cardstock */}
                <ellipse className="cat-fur pc-cut" cx="60" cy="46" rx="35" ry="27" />
            </g>
            {/* Layer 2: raised muzzle cheeks, eyes, nose & cut whiskers */}
            <g className="pc-front">
                <ellipse className="cat-cheek pc-cut" cx="51" cy="57" rx="11" ry="8" />
                <ellipse className="cat-cheek pc-cut" cx="69" cy="57" rx="11" ry="8" />
                <ellipse className="cat-eye" cx="46" cy="41" rx="6" ry="7" />
                <ellipse className="cat-eye" cx="74" cy="41" rx="6" ry="7" />
                <ellipse className="cat-pupil" cx="46" cy="42" rx="2.1" ry="4.8" />
                <ellipse className="cat-pupil" cx="74" cy="42" rx="2.1" ry="4.8" />
                <path className="cat-nose pc-cut" d="M55 52 h10 l-5 5 z" />
                <path className="cat-line" d="M60 57 q-4 4.5 -8.5 1.8 M60 57 q4 4.5 8.5 1.8 M17 49 l20 2 M17 57 l20 -2 M103 49 l-20 2 M103 57 l-20 -2" />
                {/* Overlapping foreground paws */}
                <ellipse className="cat-fur pc-cut" cx="35" cy="70" rx="12.5" ry="7.2" />
                <ellipse className="cat-fur pc-cut" cx="85" cy="70" rx="12.5" ry="7.2" />
            </g>
        </svg>
    );
}

export function SittingCat({ tone = 'ink', className = '', flip = false }) {
    return (
        <svg className={`orn cat cat-${tone} ${className}`} viewBox="0 0 100 120" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
            {/* Layer 0: back curved paper tail & far ear */}
            <g className="pc-back">
                <path className="cat-tail-cut pc-cut" d="M31 115 C 6 117 2 88 18 79 C 24 76 28 84 22 88 C 14 93 15 107 32 106 Z" />
                <polygon className="cat-fur-back pc-cut" points="42,31 44,5 59,22" />
            </g>
            {/* Layer 1: body cardstock + lighter cut belly patch */}
            <g className="pc-mid">
                <path className="cat-fur pc-cut" d="M30 116 C 16 116 14 94 22 76 C 28 62 40 54 52 54 C 66 54 75 66 77 82 C 79 100 74 116 60 116 Z" />
                <path className="cat-belly pc-cut" d="M40 114 C 36 96 42 74 56 74 C 66 74 70 96 66 114 Z" />
            </g>
            {/* Layer 2: raised head + front ear + inner ear + face */}
            <g className="pc-front">
                <polygon className="cat-fur pc-cut" points="61,21 76,4 79,31" />
                <polygon className="cat-ear" points="45,25 46,12 55,21" />
                <polygon className="cat-ear" points="64,21 74,11 75,26" />
                <circle className="cat-fur pc-cut" cx="60" cy="38" r="21" />
                <ellipse className="cat-eye" cx="53" cy="37" rx="3.6" ry="4.6" />
                <ellipse className="cat-eye" cx="69" cy="37" rx="3.6" ry="4.6" />
                <ellipse className="cat-pupil" cx="53.5" cy="37.5" rx="1.4" ry="3.2" />
                <ellipse className="cat-pupil" cx="69.5" cy="37.5" rx="1.4" ry="3.2" />
                <path className="cat-nose pc-cut" d="M58.5 45 h6 l-3 3.2 z" />
                <ellipse className="cat-fur pc-cut" cx="46" cy="114" rx="9.5" ry="5.5" />
                <ellipse className="cat-fur pc-cut" cx="65" cy="114" rx="9.5" ry="5.5" />
            </g>
        </svg>
    );
}

export function SleepingCat({ tone = 'ink', className = '' }) {
    return (
        <svg className={`orn cat cat-${tone} ${className}`} viewBox="0 0 130 70" aria-hidden="true">
            <g className="pc-back">
                <path className="cat-tail-cut pc-cut" d="M112 46 C 126 52 122 69 94 69 C 68 69 48 68 38 64 L 41 58 C 52 62 70 63 94 62 C 112 61 116 53 108 51 Z" />
                <polygon className="cat-fur-back pc-cut" points="20,34 18,12 34,26" />
            </g>
            <g className="pc-mid">
                <ellipse className="cat-fur pc-cut" cx="70" cy="46" rx="46" ry="21" />
                <ellipse className="cat-belly pc-cut" cx="76" cy="49" rx="28" ry="12" />
            </g>
            <g className="pc-front">
                <polygon className="cat-fur pc-cut" points="36,26 46,8 50,30" />
                <circle className="cat-fur pc-cut" cx="34" cy="44" r="18" />
                <path className="cat-closed" d="M24 44 q4 4 8 0 M38 44 q4 4 8 0" />
                <text className="cat-z" x="56" y="16">z</text>
                <text className="cat-z" x="66" y="8" style={{ fontSize: '9px' }}>z</text>
            </g>
        </svg>
    );
}

export function Rosette({ className = '' }) {
    // Multi-layered paper-cut anniversary seal: ribbon tails + crimson scallop + gold ring + stitched cream disc.
    const outer = Array.from({ length: 40 }, (_, i) => {
        const r = i % 2 ? 45 : 51;
        const a = (i / 40) * Math.PI * 2;
        return `${60 + r * Math.cos(a)},${56 + r * Math.sin(a)}`;
    }).join(' ');
    const inner = Array.from({ length: 32 }, (_, i) => {
        const r = i % 2 ? 38 : 42;
        const a = (i / 32) * Math.PI * 2;
        return `${60 + r * Math.cos(a)},${56 + r * Math.sin(a)}`;
    }).join(' ');

    return (
        <svg className={`orn rosette ${className}`} viewBox="0 0 120 150" aria-hidden="true">
            <g className="pc-back">
                <path className="ros-tail pc-cut" d="M38 92 L25 146 L40 135 L50 148 L58 98 Z" />
                <path className="ros-tail-fold" d="M46 95 L40 135 L50 148 L58 98 Z" />
                <path className="ros-tail pc-cut" d="M82 92 L95 146 L80 135 L70 148 L62 98 Z" />
                <path className="ros-tail-fold" d="M74 95 L80 135 L70 148 L62 98 Z" />
            </g>
            <g className="pc-mid">
                <polygon className="ros-edge pc-cut" points={outer} />
            </g>
            <g className="pc-mid">
                <polygon className="ros-mid pc-cut" points={inner} />
            </g>
            <g className="pc-front">
                <circle className="ros-face pc-cut" cx="60" cy="56" r="34" />
                <defs>
                    <path id="ros-arc" d="M34 57 a26 26 0 1 1 52 0" />
                </defs>
                <text className="ros-arc">
                    <textPath href="#ros-arc" startOffset="50%" textAnchor="middle">
                        Three years
                    </textPath>
                </text>
                <text className="ros-num" x="60" y="79" textAnchor="middle">
                    3
                </text>
            </g>
        </svg>
    );
}

export function Sparkle({ className = '', style, ...rest }) {
    return (
        <svg className={`orn sparkle ${className}`} viewBox="0 0 28 28" aria-hidden="true" style={style} {...rest}>
            <g className="pc-back">
                <path
                    className="sparkle-back pc-cut"
                    d="M14 1 C15.2 9.5 18.5 12.8 27 14 C18.5 15.2 15.2 18.5 14 27 C12.8 18.5 9.5 15.2 1 14 C9.5 12.8 12.8 9.5 14 1Z"
                />
            </g>
            <g className="pc-front">
                <path
                    className="sparkle-top pc-cut"
                    d="M13.5 5.5 C14.3 10.6 16.4 12.7 21.5 13.5 C16.4 14.3 14.3 16.4 13.5 21.5 C12.7 16.4 10.6 14.3 5.5 13.5 C10.6 12.7 12.7 10.6 13.5 5.5Z"
                />
            </g>
        </svg>
    );
}

export function Paw({ className = '', style }) {
    return (
        <svg className={`orn paw ${className}`} viewBox="0 0 44 44" aria-hidden="true" style={style}>
            {/* Paper die-cut sticker pad underneath */}
            <g className="pc-back">
                <circle className="paw-base pc-cut" cx="22" cy="24" r="19" />
            </g>
            {/* Raised cut-paper paw beans */}
            <g className="pc-front">
                <ellipse className="paw-pad pc-cut" cx="22" cy="29" rx="9" ry="7" />
                <ellipse className="paw-pad pc-cut" cx="10.5" cy="18.5" rx="3.6" ry="4.5" />
                <ellipse className="paw-pad pc-cut" cx="17.8" cy="12" rx="3.6" ry="4.5" />
                <ellipse className="paw-pad pc-cut" cx="26.2" cy="12" rx="3.6" ry="4.5" />
                <ellipse className="paw-pad pc-cut" cx="33.5" cy="18.5" rx="3.6" ry="4.5" />
            </g>
        </svg>
    );
}

export function PawTrail({ className = '' }) {
    const steps = [0, 1, 2, 3, 4, 5, 6];
    return (
        <div className={`paw-trail ${className}`} aria-hidden="true">
            {steps.map((i) => (
                <Paw key={i} style={{ left: `${8 + i * 13}%`, top: `${i % 2 ? 10 : 46}px`, transform: 'rotate(80deg)' }} />
            ))}
        </div>
    );
}

export function MiniTicket({ className = '', label = 'Admit 2', style }) {
    return (
        <span className={`orn mini-ticket ${className}`} aria-hidden="true" style={style}>
            {label}
        </span>
    );
}

export function CatFace({ tone = 'ink', className = '' }) {
    return (
        <svg className={`orn cat cat-${tone} ${className}`} viewBox="0 0 124 98" aria-hidden="true">
            {/* Layer 0: Cream die-cut cardstock backing + far ears */}
            <g className="pc-back">
                <path className="cat-backing pc-cut" d="M22 43 L24 3 L56 26 L68 26 L100 3 L102 43 A45 38 0 1 1 22 43 Z" />
                <polygon className="cat-fur-back pc-cut" points="26,42 28,7 55,29" />
                <polygon className="cat-fur-back pc-cut" points="69,29 96,7 98,42" />
            </g>
            {/* Layer 1: Inner ears + main face cardstock */}
            <g className="pc-mid">
                <polygon className="cat-ear" points="32,34 33,17 48,29" />
                <polygon className="cat-ear" points="76,29 91,17 92,34" />
                <ellipse className="cat-fur pc-cut" cx="62" cy="58" rx="39" ry="32" />
            </g>
            {/* Layer 2: Cheek cutouts, eyes, nose & cut whiskers */}
            <g className="pc-front">
                <ellipse className="cat-cheek pc-cut" cx="52" cy="70" rx="12" ry="8.5" />
                <ellipse className="cat-cheek pc-cut" cx="72" cy="70" rx="12" ry="8.5" />
                <ellipse className="cat-eye" cx="47" cy="54" rx="6.2" ry="7.2" />
                <ellipse className="cat-eye" cx="77" cy="54" rx="6.2" ry="7.2" />
                <ellipse className="cat-pupil" cx="47" cy="55" rx="2.2" ry="5.2" />
                <ellipse className="cat-pupil" cx="77" cy="55" rx="2.2" ry="5.2" />
                <path className="cat-nose pc-cut" d="M57 65 h10 l-5 4.5 z" />
                <path className="cat-line" d="M62 69.5 q-4 4.5 -9 2 M62 69.5 q4 4.5 9 2 M14 62 l22 2 M14 71 l22 -2 M110 62 l-22 2 M110 71 l-22 -2" />
            </g>
        </svg>
    );
}

export function WalkingCat({ tone = 'ink', className = '' }) {
    return (
        <svg className={`orn cat walking-cat cat-${tone} ${className}`} viewBox="0 0 170 96" aria-hidden="true">
            {/* Layer 0: Far legs + curved cut-paper tail */}
            <g className="pc-back">
                <path className="cat-tail-cut pc-cut" d="M36 47 C 13 43 6 20 19 6 L 26 11 C 17 22 21 37 38 40 Z" />
                <rect className="cat-fur-back leg leg-b pc-cut" x="60" y="54" width="9" height="36" rx="4.5" />
                <rect className="cat-fur-back leg leg-b pc-cut" x="104" y="54" width="9" height="36" rx="4.5" />
                <polygon className="cat-fur-back pc-cut" points="130,24 134,2 148,18" />
            </g>
            {/* Layer 1: Body + lighter paper saddle patch */}
            <g className="pc-mid">
                <ellipse className="cat-fur pc-cut" cx="86" cy="50" rx="52" ry="20" />
                <path className="cat-belly pc-cut" d="M64 33 C 76 30 96 30 108 33 C 102 45 70 45 64 33 Z" />
            </g>
            {/* Layer 2: Foreground legs + raised head cardstock */}
            <g className="pc-front">
                <rect className="cat-fur leg leg-a pc-cut" x="44" y="54" width="9" height="36" rx="4.5" />
                <rect className="cat-fur leg leg-a pc-cut" x="120" y="54" width="9" height="36" rx="4.5" />
                <polygon className="cat-fur pc-cut" points="148,18 162,4 162,28" />
                <circle className="cat-fur pc-cut" cx="148" cy="34" r="18" />
                <ellipse className="cat-eye" cx="155" cy="31" rx="3.2" ry="4" />
                <ellipse className="cat-pupil" cx="156" cy="31.5" rx="1.2" ry="2.8" />
                <path className="cat-nose pc-cut" d="M163 37 l5 -1 l-2.5 4.5 z" />
            </g>
        </svg>
    );
}

export function Fish({ className = '', style }) {
    return (
        <svg className={`orn fish ${className}`} viewBox="0 0 66 36" aria-hidden="true" style={style}>
            {/* Layer 0: Deeper amber tail fin */}
            <g className="pc-back">
                <path className="fish-back pc-cut" d="M46 18 L 64 5 L 60 18 L 64 31 Z" />
            </g>
            {/* Layer 1: Raised warm gold body cardstock */}
            <g className="pc-mid">
                <path className="fish-body pc-cut" d="M5 18 C 16 2 41 2 52 18 C 41 34 16 34 5 18 Z" />
            </g>
            {/* Layer 2: Foreground cream-gold gill crescent + pectoral fin + eye */}
            <g className="pc-front">
                <path className="fish-fin pc-cut" d="M22 6 C 27 12 27 24 22 30 C 17 24 17 12 22 6 Z" />
                <path className="fish-fin pc-cut" d="M27 19 L 37 15 L 33 25 Z" />
                <circle className="fish-eye" cx="14.5" cy="16" r="2.7" />
            </g>
        </svg>
    );
}

export function Yarn({ className = '', style }) {
    return (
        <svg className={`orn yarn ${className}`} viewBox="0 0 84 74" aria-hidden="true" style={style}>
            {/* Layer 0: Trailing cut-paper thread + deep rose base circle */}
            <g className="pc-back">
                <path className="yarn-thread-cut pc-cut" d="M59 46 C 71 50 76 58 81 70 L 75 72 C 71 62 67 55 57 52 Z" />
                <circle cx="35" cy="35" r="30" className="yarn-back pc-cut" />
            </g>
            {/* Layer 1: Overlapping stacked crescent cardstock bands */}
            <g className="pc-mid">
                <path className="yarn-band-1 pc-cut" d="M7 28 C 22 14 48 14 63 26 C 58 40 34 45 7 28 Z" />
                <path className="yarn-band-2 pc-cut" d="M12 48 C 24 33 50 32 62 44 C 52 60 28 64 12 48 Z" />
            </g>
            {/* Layer 2: Topmost diagonal paper wrap band */}
            <g className="pc-front">
                <path className="yarn-band-3 pc-cut" d="M22 8 C 36 18 44 38 40 62 C 26 58 14 38 22 8 Z" />
            </g>
        </svg>
    );
}
