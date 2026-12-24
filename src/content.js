// Every word Nand reads lives here. Lines marked TODO are placeholders to swap for the real thing.

export const WEDDING_DATE = '2023-12-25T14:30:00+07:00';

export const names = { her: 'Nand', him: 'Cad' };

export const hero = {
    cutout: 'cutouts/hero-cartoon.webp',
    kicker: 'Happy third anniversary',
    line: 'Three years, one wedding, a thousand inside jokes and far too many cat videos sent at 2am.',
};

// Virtual paper-cut flower interlude right after unlocking the passcode.
export const flowerGift = {
    img: 'art/flower-bouquet.webp',
    alt: 'A layered paper-cut bouquet of white lilies, blush and crimson roses wrapped in cream paper with a champagne gold ribbon',
    kicker: 'For You · 25 December 2026',
    title: 'A bouquet for Nand',
    note: "I'm sorry I couldn't hand you real flowers today with everything feeling so uncertain — I really, truly wanted to. Until I can put a real bouquet in your hands, here are these, made just for you.",
    sign: 'Love, Cad',
    cta: 'Accept flowers & continue →',
};

// "Meet the cats": the two of us, as cats.
export const cats = [
    {
        name: 'Nand',
        tone: 'red',
        photo: 'photos/nand-medal.jpg',
        alt: 'Nand smiling proudly holding her Guardian Run 10K finisher medal',
        breed: 'Rare laughing cat',
        bio: '10K medal collector, arcade crown holder, and the only chef whose cooking beats every GoFood order.',
    },
    {
        name: 'Cad',
        tone: 'ink',
        photo: 'photos/cad-medal.jpg',
        alt: 'Cad at GBK Stadium holding his 10K finisher medal in a Buff Cat t-shirt',
        breed: 'Domestic goofball',
        bio: 'Runs 10Ks in a Buff Cat shirt, tells the same joke twice, and still loses to Nand at the arcade.',
    },
];

// "Three little notes": sealed paper-cut envelopes Nand taps to unfold.
export const envelopes = [
    {
        id: 'note-1',
        seal: '01',
        tag: 'Note 01',
        tone: 'ivory',
        prompt: 'Open for the honest part',
        title: 'Why I still choose you every day',
        body: 'Three years in and you are still the first person I want to tell every silly story to, the only running partner I wake up at 4am for even when I can barely keep up with your pace, and my favorite place to come home to. Life with you feels softer, louder, and ten times funnier.',
        sign: 'Always yours, Cad',
    },
    {
        id: 'note-2',
        seal: '02',
        tag: 'Note 02',
        tone: 'blush',
        prompt: 'Open for a tiny confession',
        title: 'Things I owe you a redo for',
        body: 'I owe you a much fancier dinner than my nervous "let me meet your parents" speech, a real Mangkunegarun start line where nobody gets scammed, and a hundred more slow mornings with warm sourdough and nowhere to rush.',
        sign: 'Trying harder every year, Cad',
    },
    {
        id: 'note-3',
        seal: '03',
        tag: 'Note 03',
        tone: 'cream',
        prompt: 'Open for Year Four',
        title: 'What I want for us next',
        body: 'More finisher medals, more Solo food trips, more nights laughing at nothing on the couch, and plenty of quiet hours together with zero alarms. Thank you for being my wife, my best friend, and my favorite home for three whole years.',
        sign: 'Here is to Year 4, Cad',
    },
];

// "Run & Trail Log": Strava-meets-scrapbook section.
export const trailLog = {
    title: 'Run & Trail Log',
    intro: 'Two cats who traded lazy Sundays for early alarms, sweaty high-fives, and post-run Sweet of Sourdough.',
    art: 'art/running-cats.webp',
    artAlt: 'Two cute cats jogging together along a sunlit mountain trail',
    badge: 'art/sourdough-badge.webp',
    badgeAlt: 'Paper-cut sticker of a warm sourdough loaf with a heart of butter',
    routeTitle: 'Every 5AM Home Start → SLU 2027?',
    stats: [
        { label: 'Activity', value: 'Runs & Trails' },
        { label: 'Avg Pace', value: "Nand's Pace (Cad Dying)" },
        { label: 'Elevation', value: 'Upward Only' },
        { label: 'Post-Run Fuel', value: 'Sweet of Sourdough' },
    ],
    checkpoints: [
        { km: 'KM 01', label: '4am alarm (wide awake)' },
        { km: 'KM 05', label: "Chasing Nand's pace" },
        { km: 'SUMMIT', label: 'Sweaty selfie + views' },
        { km: 'FINISH', label: 'Sweet of Sourdough' },
    ],
};

// "Purr-fect moments": the gallery. Funny and sweet, ordered to balance the 3 desktop columns.
export const moments = [
    { img: 'photos/walk.jpg', caption: 'Griya Joglo, 25 December 2023. Married, and still giggling.', alt: 'Walking hand in hand in white, looking back over our shoulders' },
    { img: 'photos/stairs.jpg', caption: 'The bouquet. She laughed so hard he nearly dropped it.', alt: 'Cad handing Nand a white bouquet on the stairs while she laughs' },
    { img: 'photos/gbk-run.jpg', caption: 'GBK Stadium 10K. Medal tested for real gold immediately.', alt: 'Cad biting his 10K medal while hugging Nand at GBK Stadium' },
    { img: 'photos/onepiece.jpg', caption: 'Crashed a wedding on Whole Cake Island. Ours went better.', alt: 'Posing in front of the Sanji and Pudding wedding cut-out' },
    { img: 'photos/hug.jpg', caption: 'The longest hug of the whole day.', alt: 'A long hug after the wedding vows' },
    { img: 'photos/solo-soto.jpg', caption: 'Soto Triwindu, Solo. Worth every early morning.', alt: 'Smiling together outside Soto Triwindu in Solo' },
    { img: 'photos/toss.jpg', caption: 'Bouquet toss. Everyone wanted it very badly.', alt: 'Nand throwing the bouquet while friends reach for it' },
    { img: 'photos/kitchen.jpg', caption: 'Two cups, one croissant, zero intention of sharing.', alt: 'Nand smiling over a cup of coffee across the table' },
    { img: 'photos/graduation.jpg', caption: 'Before everything: snacks, flowers and one very obvious crush.', alt: 'Us at graduation behind a table of gifts and flowers' },
    { img: 'photos/solo-kauman.jpg', caption: 'Kauman, Surakarta. Matching outfits, same silly grins.', alt: 'Selfie in front of the Kauman Surakarta cotton banner' },
    { img: 'photos/flower-lights.jpg', caption: 'A whole room of glowing flowers, still only looking at you.', alt: 'Smiling together surrounded by glowing yellow floral projections' },
    { img: 'photos/goat.jpg', caption: 'We paid to watch stand-up. We do it for free at home.', alt: 'Selfie at the GOAT stand-up show' },
    { img: 'photos/garden-laugh.jpg', caption: 'Caught mid-laugh under the garden vines.', alt: 'Nand laughing while checking her phone under a leafy pergola' },
    { img: 'photos/holdhands.jpg', caption: 'The quiet bits are my favorite bits.', alt: 'Our hands held across a window seat with white lilies' },
    { img: 'photos/ringhands.jpg', caption: 'Two rings and one very nervous groom.', alt: 'Our hands with wedding rings over the lace dress' },
    { img: 'photos/curtain.jpg', caption: 'Year three. Same window light, same silly grin.', alt: 'Us facing each other in front of a sheer curtain' },
    { img: 'photos/doorway.jpg', caption: 'Just us, in a doorway, for one second.', alt: 'Our silhouettes, foreheads touching, in a bright doorway' },
    { img: 'photos/pine-trail.jpg', caption: 'Pine trees, wildflowers, and my favorite trail buddy.', alt: 'Nand walking along a sunny pine trail with orange wildflowers' },
];

// "Cat-astrophes": the bloopers.
export const bloopers = [
    { img: 'photos/pizza.jpg', caption: 'Weapon of choice: one pizza spatula', alt: 'Nand hiding half her face behind a pizza spatula' },
    { img: 'photos/window.jpg', caption: 'Visiting hours are over', alt: 'Black and white portrait through a wooden window frame' },
    { img: 'photos/artjog.jpg', caption: 'Two very serious art critics', alt: 'Each of us holding an art receipt over our face' },
    { img: 'photos/train.jpg', caption: "Caught replying 'ok' to a nine-paragraph text", alt: 'Nand on the train, masked, reading her phone' },
    { img: 'photos/reach.jpg', caption: 'Synchronized falling, take four', alt: 'Both of us reaching forward on the floor, laughing' },
    { img: 'photos/park.jpg', caption: 'He said one photo. It was forty.', alt: 'Selfie together under a big tree' },
    { img: 'photos/paper.jpg', caption: 'Hide and seek champion (she lost)', alt: 'Nand smiling behind a paper-panel artwork' },
    { img: 'photos/sofa.jpg', caption: 'Two very cool pairs of sneakers', alt: 'Our feet and sneakers by the sofa in window light' },
];

// The "Find Nand" mini game. x and y are where she is in the photo, as fractions of its shown size.
export const findNand = {
    img: 'photos/miniature.jpg',
    alt: 'A miniature city of stilt houses and cables, with Nand somewhere behind it',
    x: 0.88,
    y: 0.41,
    radius: 0.14,
    found: 'Found her! The cat found her faster, but still.',
};

// "Three years in numbers". The day count is added live.
export const numbers = [
    { value: '1', label: 'wedding, the best day ever' },
    { value: '100+', label: 'fried chicken orders on GoFood' },
    { value: '2', label: 'people who laugh at the same dumb things' },
    { value: '∞', label: 'time in the bedroom' },
];

// "Feed the cats": every right answer drops a fish in the bowl. Four fish unlock your anniversary prize.
export const quiz = [
    {
        q: "What is Irsyad's favorite food?",
        options: ['Fried rice', 'Crispy smashed chicken', 'Chicken porridge', 'None of the above'],
        answer: 3,
        correctNote: "You're right — Irsyad's favorite food is your cooking.",
    },
    {
        q: 'How many tickets did you win on your first arcade try that you wore as a crown?',
        options: ['50', '100', '150', '1,000'],
        answer: 2,
        correctNote: 'Glad you remember this :)',
    },
    {
        q: 'At which restaurant did I tell you I wanted to be serious and meet your parents?',
        options: ['Shabu Hachi', 'Hachi Grill', 'Kintan Buffet', 'Sushi Hiro'],
        answer: 0,
        correctNote: "Sorry if it wasn't too memorable :( should've done it better.",
    },
    {
        q: 'Which voucher did we always use for Yoshinoya during college?',
        options: ['Traveloka', 'tiket.com', 'GoPay', 'Shopee'],
        answer: 0,
        correctNote: 'Bet you forgot :)',
    },
];

export const giftNote = {
    line: 'Happy 3rd anniversary, Nand. Every mile, mountain, and match is better with you.',
    sign: 'Love, Cad',
};

export const prizes = [
    {
        id: 'vest',
        title: 'Running / Trekking Vest',
        tag: 'Trail Ready',
        badge: 'Pace & Peaks',
        img: 'art/prize-vest.webp',
        alt: 'Illustrated trail running hydration vest with soft flasks',
        pitch: 'Lightweight hydration vest for sunrise runs, long trails, and carrying emergency snacks.',
    },
    {
        id: 'pole',
        title: 'Trekking Pole',
        tag: 'Summit Partner',
        badge: 'Trail Boss',
        img: 'art/prize-pole.webp',
        alt: 'Illustrated folding trekking poles with cork handles',
        pitch: 'Ultralight folding poles for steep climbs, muddy descents, and conquering our next peak together.',
    },
    {
        id: 'racket',
        title: 'Tennis Racket',
        tag: 'Court Champion',
        badge: 'Game, Set, Match',
        img: 'art/prize-racket.webp',
        alt: 'Illustrated crimson and ivory tennis racket with tennis balls',
        pitch: 'A fresh racket for weekend rallies, dramatic serves, and inevitably beating Cad in straight sets.',
    },
];
