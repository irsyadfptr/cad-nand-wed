// Every word Nand reads lives here. Lines marked TODO are placeholders to swap for the real thing.

export const WEDDING_DATE = '2023-12-25T14:30:00+07:00';

// Optional: put Cad's WhatsApp number in international format without "+" (e.g. '6281234567890')
// so the claim button opens his chat directly. Leave empty to open WhatsApp's contact picker.
export const CAD_WHATSAPP = '';

export const names = { her: 'Nand', him: 'Cad' };

export const hero = {
    cutout: 'cutouts/hero-cartoon.webp',
    kicker: 'Happy third anniversary',
    line: 'Three years, one wedding, a thousand inside jokes and far too many cat videos sent at 2am.', // TODO: tweak
};

// "Meet the cats": the two of us, as cats.
export const cats = [
    {
        name: 'Nand',
        tone: 'red',
        photo: 'photos/nand-medal.jpg',
        alt: 'Nand smiling proudly holding her Guardian Run 10K finisher medal',
        breed: 'Rare laughing cat',
        likes: '10K finisher medals, pizza, arcade jackpots, winning every argument about dinner.',
        dislikes: 'Being hungry. Being told "five more minutes".',
    },
    {
        name: 'Cad',
        tone: 'ink',
        photo: 'photos/cad-medal.jpg',
        alt: 'Cad at GBK Stadium holding his 10K finisher medal in a Buff Cat t-shirt',
        breed: 'Domestic goofball',
        likes: 'Nand. Running 10Ks in a Buff Cat shirt. Telling the same joke twice.',
        dislikes: 'Losing to Nand at the arcade. Which is always.',
    },
];

// "Three chapters": the timeline of how we got here.
export const chapters = [
    {
        tag: 'Prologue',
        date: 'Before 2023',
        title: 'Snacks, flowers & one obvious crush',
        text: 'Graduation photos, long chats, and the moment we realised we laughed at the exact same ridiculous things.',
        photo: 'photos/graduation.jpg',
        alt: 'Us at graduation behind a table of gifts and flowers',
    },
    {
        tag: 'Chapter 01',
        date: '25 December 2023',
        title: 'One breath in Blitar',
        text: 'Griya Joglo. Two rings, one very nervous groom, the longest hug of the day, and a bouquet she almost made me drop.',
        photo: 'photos/walk.jpg',
        alt: 'Walking hand in hand in white at Griya Joglo',
    },
    {
        tag: 'Chapter 02',
        date: '2024 — 2025',
        title: 'Arcades, comedy shows & 2am cat videos',
        text: '150-ticket jackpots, crashing a wedding on Whole Cake Island, stand-up nights, and far too many pizza dinners.',
        photo: 'photos/arcade.jpg',
        alt: 'Nand laughing behind her hand, holding a 150-ticket arcade roll',
    },
    {
        tag: 'Chapter 03',
        date: '25 December 2026',
        title: '10K medals, Solo trips & year three',
        text: 'GBK finish lines, Solo soto mornings, glowing flower rooms, and a thousand ordinary days I would never trade.',
        photo: 'photos/gbk-run.jpg',
        alt: 'Cad biting his 10K medal while hugging Nand at GBK Stadium',
    },
];

// "Run & Trail Log": Strava-meets-scrapbook section.
export const trailLog = {
    title: 'Run & Trail Log',
    intro: 'Two cats who traded lazy Sundays for early alarms, sweaty high-fives, and post-run iced coffee.',
    art: 'art/running-cats.webp',
    artAlt: 'Two cute cats jogging together along a sunlit mountain trail',
    routeTitle: 'Blitar → GBK 10K → Every Trail Ahead',
    stats: [
        { label: 'Activity', value: 'Runs & Trails' },
        { label: 'Avg Pace', value: 'Coffee Speed' },
        { label: 'Elevation', value: 'Upward Only' },
        { label: 'Post-Run Fuel', value: 'Iced Latte' },
    ],
    checkpoints: [
        { km: 'KM 01', label: '5am alarm (regret)' },
        { km: 'KM 05', label: 'Actually having fun' },
        { km: 'SUMMIT', label: 'Sweaty selfie + views' },
        { km: 'FINISH', label: 'Carbs & iced coffee' },
    ],
};

// "Purr-fect moments": the gallery. Funny and sweet, ordered to balance the 3 desktop columns.
export const moments = [
    { img: 'photos/walk.jpg', caption: 'Griya Joglo, 25 December 2023. Married, and still giggling.', alt: 'Walking hand in hand in white, looking back over our shoulders' },
    { img: 'photos/stairs.jpg', caption: 'The bouquet. She laughed so hard he nearly dropped it.', alt: 'Cad handing Nand a white bouquet on the stairs while she laughs' },
    { img: 'photos/gbk-run.jpg', caption: 'GBK Stadium 10K. Medal tested for real gold immediately.', alt: 'Cad biting his 10K medal while hugging Nand at GBK Stadium' },
    { img: 'photos/onepiece.jpg', caption: 'Crashed a wedding on Whole Cake Island. Ours went better.', alt: 'Posing in front of the Sanji and Pudding wedding cut-out' },
    { img: 'photos/hug.jpg', caption: 'The longest hug of the whole day.', alt: 'A long hug after the akad' },
    { img: 'photos/solo-soto.jpg', caption: 'Soto Triwindu, Solo. Worth every early morning.', alt: 'Smiling together outside Soto Triwindu in Solo' },
    { img: 'photos/toss.jpg', caption: 'Bouquet toss. Everyone wanted it very badly.', alt: 'Nand throwing the bouquet while friends reach for it' },
    { img: 'photos/kitchen.jpg', caption: 'Two cups, one croissant, zero intention of sharing.', alt: 'Nand smiling over a cup of coffee across the table' },
    { img: 'photos/graduation.jpg', caption: 'Before everything: snacks, flowers and one very obvious crush.', alt: 'Us at graduation behind a table of gifts and flowers' },
    { img: 'photos/solo-kauman.jpg', caption: 'Kauman, Surakarta. Matching outfits, same silly grins.', alt: 'Selfie in front of the Kauman Surakarta cotton banner' },
    { img: 'photos/flower-lights.jpg', caption: 'A whole room of glowing flowers, still only looking at you.', alt: 'Smiling together surrounded by glowing yellow floral projections' },
    { img: 'photos/goat.jpg', caption: 'We paid to watch stand-up. We do it for free at home.', alt: 'Selfie at the GOAT stand-up show' },
    { img: 'photos/garden-laugh.jpg', caption: 'Caught mid-laugh under the garden vines.', alt: 'Nand laughing while checking her phone under a leafy pergola' },
    { img: 'photos/holdhands.jpg', caption: 'The quiet bits are my favourite bits.', alt: 'Our hands held across a window seat with white lilies' },
    { img: 'photos/ringhands.jpg', caption: 'Two rings and one very nervous groom.', alt: 'Our hands with wedding rings over the lace dress' },
    { img: 'photos/curtain.jpg', caption: 'Year three. Same window light, same silly grin.', alt: 'Us facing each other in front of a sheer curtain' },
    { img: 'photos/doorway.jpg', caption: 'Just us, in a doorway, for one second.', alt: 'Our silhouettes, foreheads touching, in a bright doorway' },
    { img: 'photos/pine-trail.jpg', caption: 'Pine trees, wildflowers, and my favourite trail buddy.', alt: 'Nand walking along a sunny pine trail with orange wildflowers' },
];

// "Cat-astrophes": the bloopers.
export const bloopers = [
    { img: 'photos/pizza.jpg', caption: 'Weapon of choice: one pizza spatula', alt: 'Nand hiding half her face behind a pizza spatula' },
    { img: 'photos/window.jpg', caption: 'Visiting hours are over', alt: 'Black and white portrait through a wooden window frame' },
    { img: 'photos/artjog.jpg', caption: 'Two very serious art critics', alt: 'Each of us holding an art receipt over our face' },
    { img: 'photos/train.jpg', caption: "Caught replying 'ok' to a nine-paragraph text", alt: 'Nand on the train, masked, reading her phone' },
    { img: 'photos/reach.jpg', caption: 'Synchronised falling, take four', alt: 'Both of us reaching forward on the floor, laughing' },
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
    { value: '150', label: 'arcade tickets, on the first try' },
    { value: '2', label: 'people who laugh at the same dumb things' },
    { value: '∞', label: 'pizza dinners still to go' },
];

// "Feed the cats": every right answer drops a fish in the bowl. Five fish unlock your anniversary prize.
export const quiz = [
    {
        q: 'Where did we have our akad?',
        options: ['Balai Sarbini, Jakarta', 'Griya Joglo, Blitar', 'Jogja National Museum', 'Bubulak, Bogor'],
        answer: 1,
    },
    {
        q: 'What date did we get married?',
        options: ['30 December 2023', '25 December 2023', '20 July 2024', '14 February 2023'],
        answer: 1,
    },
    {
        q: 'Whose show did we watch on 20 July 2024?',
        options: ['GOAT', 'A Coldplay concert', 'A wayang show', 'A K-pop fan meet'],
        answer: 0,
    },
    {
        q: 'Whose wedding did we photobomb at the One Piece exhibition?',
        options: ['Luffy and Hancock', 'Sanji and Pudding', 'Zoro and Tashigi', 'Big Mom and Kaido'],
        answer: 1,
    },
    {
        q: 'How many tickets were on your famous arcade roll?',
        options: ['50', '100', '150', '1,000'],
        answer: 2,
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

// The little film is rendered from /trailer. Drop your own at public/video/anniversary.mp4 to replace it.
export const film = {
    own: 'video/anniversary.mp4',
    rendered: 'video/trailer.mp4',
    poster: 'photos/walk.jpg',
};
