// Content for the About page. Roles and dates come from the CV; edit freely.

export type PlaceType = 'life' | 'work' | 'travel' | 'dream';
/** A place's mark as HTML: letters and typographic symbols as text, the plane as a drawn icon (no emoji on the site). */
export const markHtml = (mark: string) =>
  mark === 'plane' ? '<svg class="mark__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 13.5 3 11l1.5-1.5 7.5 1 4-4.5a2.1 2.1 0 0 1 3 3l-4.5 4 1 7.5L14 22l-2.5-7.5z"/></svg>' : mark.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export const typeLabel: Record<PlaceType, string> = { life: 'Life', work: 'Work', travel: 'Travel', dream: 'Dream' };

export interface Place {
  id: string;
  type: PlaceType;
  /** Role for work places, place name for life places. */
  title: string;
  /** Second line in the timeline row. */
  sub: string;
  /** Company or project name, for the pin tooltip of work places. */
  org?: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  /** One or two letters shown on the pin and the row icon. */
  mark: string;
  start: string;
  end: string;
  summary: string;
  highlights?: string[];
  stats?: [string, string][];
  tags?: string[];
  link?: { label: string; href: string };
}

export const places: Place[] = [
  {
    id: 'lupa',
    type: 'work',
    title: 'Middle Product Designer',
    sub: 'Lupa, Petah Tikva',
    org: 'Lupa',
    city: 'Petah Tikva',
    country: 'Israel',
    lat: 32.084,
    lng: 34.8878,
    mark: 'L',
    start: '2026',
    end: 'now',
    summary: 'Photo books from phone photos, across the iOS app and the web editor. The only product designer on the team.',
    highlights: [
      'Leading the redesign of the core web platform: information architecture, usability, consistency',
      'Designing a new mobile app from the ground up',
      'Growing the design system with reusable components, patterns and docs',
    ],
    tags: ['iOS', 'Web', 'Design system'],
    // link: { label: 'View case study', href: '/work/lupa' }, // back when the Lupa case launches
  },
  {
    id: 'loqal',
    type: 'work',
    title: 'Middle Product Designer',
    sub: 'LOQAL, Tel Aviv',
    org: 'LOQAL',
    city: 'Tel Aviv',
    country: 'Israel',
    lat: 32.0853,
    lng: 34.7818,
    mark: 'Q',
    start: '2025',
    end: '2026',
    summary: 'Israel’s first local marketplace, an early-stage e-commerce startup. New checkout and the LOQAL+ subscription.',
    stats: [
      ['−11%', 'delivery step drop-off'],
      ['9–11%', 'LOQAL+ opt-in'],
      ['2.4×', 'LTV per subscriber'],
    ],
    highlights: [
      'Checkout rebuilt as one action per screen: completion up 8–12%',
      'Subscription offered in context inside checkout, 35–40% trial-to-paid',
      'Yearly plan framed as a monthly price with a −27% badge: 25% pick yearly',
    ],
    tags: ['iOS', 'Checkout', 'Subscriptions'],
    link: { label: 'View case study', href: '/work/loqal' },
  },
  {
    id: 'styledrop',
    type: 'work',
    title: 'Product Designer',
    sub: 'StyleDrop, a fashion MVP',
    org: 'StyleDrop',
    city: 'Tel Aviv',
    country: 'Israel',
    lat: 32.0753,
    lng: 34.7718,
    mark: 'S',
    start: '2024',
    end: '2024',
    summary: 'A fashion app that sells stylist-curated capsules instead of single items. MVP designed and shipped in two months.',
    tags: ['iOS', 'Startup MVP'],
    link: { label: 'View case study', href: '/work/styledrop' },
  },
  {
    id: 'kuferak',
    type: 'work',
    title: 'UX/UI Designer',
    sub: 'Kuferak, Minsk',
    org: 'Kuferak',
    city: 'Minsk',
    country: 'Belarus',
    lat: 53.9006,
    lng: 27.559,
    mark: 'K',
    start: '2023',
    end: '2024',
    summary: 'A startup marketplace and eco-logistics platform for Belarusian craft makers and local farmers.',
    highlights: ['Led end-to-end design of 7 core user flows, from concept to high fidelity'],
    tags: ['Marketplace', 'Web'],
  },
  {
    id: 'freelance',
    type: 'work',
    title: 'Web Designer',
    sub: 'Freelance in Belarus and Israel',
    org: 'Freelance',
    city: 'Minsk',
    country: 'Belarus',
    lat: 53.91,
    lng: 27.57,
    mark: 'F',
    start: '2021',
    end: '2023',
    summary: 'Designed and built websites for private clients in Belarus and Israel.',
    tags: ['Web'],
  },
  {
    id: 'israel',
    type: 'life',
    title: 'Petah Tikva, Israel',
    sub: 'Home now',
    city: 'Petah Tikva',
    country: 'Israel',
    lat: 32.0917,
    lng: 34.8857,
    mark: '⌂',
    start: '',
    end: 'now',
    summary: 'Home now. Working days run in Hebrew, English and Russian.',
    tags: ['Hebrew', 'English', 'Russian'],
  },
  {
    id: 'minsk',
    type: 'life',
    title: 'Minsk, Belarus',
    sub: 'Where I was born, grew up and studied',
    city: 'Minsk',
    country: 'Belarus',
    lat: 53.893,
    lng: 27.567,
    mark: '✶',
    start: '',
    end: '',
    summary: 'Linguistics degree at Minsk State Linguistic University (2016–2020), then a web design and UX/UI course, and the first design jobs.',
    tags: ['Linguistics', 'First design jobs'],
  },
  {
    id: 'srilanka',
    type: 'travel',
    title: 'Sri Lanka',
    sub: 'Travel',
    city: 'Colombo',
    country: 'Sri Lanka',
    lat: 6.9271,
    lng: 79.8612,
    mark: 'plane',
    start: '',
    end: '',
    summary: 'Add a line about this trip.', // TODO(Vera): when, why, a favourite moment
  },
  {
    id: 'hungary',
    type: 'travel',
    title: 'Hungary',
    sub: 'Travel',
    city: 'Budapest',
    country: 'Hungary',
    lat: 47.4979,
    lng: 19.0402,
    mark: 'plane',
    start: '',
    end: '',
    summary: 'Add a line about this trip.', // TODO(Vera): when, why, a favourite moment
  },
  {
    id: 'armenia',
    type: 'travel',
    title: 'Armenia',
    sub: 'Travel',
    city: 'Yerevan',
    country: 'Armenia',
    lat: 40.1792,
    lng: 44.4991,
    mark: 'plane',
    start: '',
    end: '',
    summary: 'Add a line about this trip.', // TODO(Vera): when, why, a favourite moment
  },
  {
    id: 'spain',
    type: 'travel',
    title: 'Spain',
    sub: 'Travel',
    city: 'Madrid',
    country: 'Spain',
    lat: 40.4168,
    lng: -3.7038,
    mark: 'plane',
    start: '',
    end: '',
    summary: 'Add a line about this trip.', // TODO(Vera): when, why, a favourite moment
  },
  {
    id: 'uk',
    type: 'travel',
    title: 'United Kingdom',
    sub: 'Travel',
    city: 'London',
    country: 'United Kingdom',
    lat: 51.5072,
    lng: -0.1276,
    mark: 'plane',
    start: '',
    end: '',
    summary: 'Add a line about this trip.', // TODO(Vera): when, why, a favourite moment,
  },
  {
    id: 'japan',
    type: 'dream',
    title: 'Japan',
    sub: 'Dream trip',
    city: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lng: 139.6503,
    mark: '☆',
    start: '',
    end: '',
    summary: 'On my list.', // TODO(Vera): placeholder dream country, swap for your own and add a line why
  },
  {
    id: 'iceland',
    type: 'dream',
    title: 'Iceland',
    sub: 'Dream trip',
    city: 'Reykjavik',
    country: 'Iceland',
    lat: 64.1466,
    lng: -21.9426,
    mark: '☆',
    start: '',
    end: '',
    summary: 'On my list.', // TODO(Vera): placeholder dream country, swap for your own and add a line why
  },
  {
    id: 'italy',
    type: 'dream',
    title: 'Italy',
    sub: 'Dream trip',
    city: 'Rome',
    country: 'Italy',
    lat: 41.9028,
    lng: 12.4964,
    mark: '☆',
    start: '',
    end: '',
    summary: 'On my list.', // TODO(Vera): placeholder dream country, swap for your own and add a line why
  },
  {
    id: 'australia',
    type: 'dream',
    title: 'Australia',
    sub: 'Dream trip',
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lng: 151.2093,
    mark: '☆',
    start: '',
    end: '',
    summary: 'On my list.',
  },
  {
    id: 'newzealand',
    type: 'dream',
    title: 'New Zealand',
    sub: 'Dream trip',
    city: 'Queenstown',
    country: 'New Zealand',
    lat: -45.0312,
    lng: 168.6626,
    mark: '☆',
    start: '',
    end: '',
    summary: 'On my list.',
  },
];

/** The journey drawn as an arc on the globe. */
export const journey: [number, number][] = [
  [53.9006, 27.559],
  [32.0853, 34.7818],
];

// ---- Outside work cards
// Spotify: paste a playlist link (Share → Copy link to playlist). Its name and cover are fetched at build time,
// and the play button opens Spotify's own player for it.
export const spotify = {
  playlist: 'https://open.spotify.com/playlist/6IpWdGOfVWTYplxSF0JYcY',
};

// Right now: surf. Live wave height for this spot comes from Open-Meteo's free marine forecast.
export const surf = {
  spot: 'Tel Aviv',
  lat: 32.08,
  lng: 34.76,
};

// Always: books. Stand-ins for now: zillennial favourites. TODO(Vera): swap in your own and one line each.
export const books = [
  { title: 'Harry Potter and the Philosopher’s Stone', author: 'J.K. Rowling', note: 'The book a whole generation grew up inside.', color: '#7a2e2a' },
  { title: 'The Hunger Games', author: 'Suzanne Collins', note: 'Read in one night, then argued about for years.', color: '#1f1f22' },
  { title: 'The Perks of Being a Wallflower', author: 'Stephen Chbosky', note: 'Teenage feelings, written down honestly.', color: '#c9a86a' },
  { title: 'Normal People', author: 'Sally Rooney', note: 'Quiet, precise, and it stays with you.', color: '#d9d4c7' },
  { title: 'Atomic Habits', author: 'James Clear', note: 'Small systems over big resolutions.', color: '#5b6b8c' },
  { title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', note: 'Pure page-turner, BookTok was right.', color: '#2f3a33' },
];

// Next: movies: recent favourites, horror and older films, mixed so the stack never shows three of a kind.
// `poster` names the film's poster in src/assets/about/posters (from its Wikipedia page); `color` shows while it loads.
export const movies = [
  { title: 'Past Lives', year: '2023', by: 'Celine Song', length: '1 h 46 min', note: 'Moving countries and the lives you didn’t live.', color: '#3f6f86', poster: 'past-lives' },
  { title: 'Insidious', year: '2010', by: 'James Wan', length: '1 h 43 min', note: 'Lights on, door locked, still no.', color: '#1c1f24', poster: 'insidious' },
  { title: 'Léon: The Professional', year: '1994', by: 'Luc Besson', length: '1 h 50 min', note: 'A hitman, a girl and a houseplant.', color: '#3a3430', poster: 'leon' },
  { title: 'Everything Everywhere All at Once', year: '2022', by: 'Daniels', length: '2 h 19 min', note: 'Chaos, bagels and a lot of heart.', color: '#e2b53e', poster: 'eeaao' },
  { title: 'Carrie', year: '1976', by: 'Brian De Palma', length: '1 h 38 min', note: 'The prom that went very wrong.', color: '#7a1f1f', poster: 'carrie' },
  { title: 'The Talented Mr. Ripley', year: '1999', by: 'Anthony Minghella', length: '2 h 19 min', note: 'Italian summer, very bad decisions.', color: '#2f5d7a', poster: 'talented-mr-ripley' },
  { title: 'Dune: Part Two', year: '2024', by: 'Denis Villeneuve', length: '2 h 46 min', note: 'Made for the biggest screen in town.', color: '#c4733b', poster: 'dune-part-two' },
  { title: 'Hereditary', year: '2018', by: 'Ari Aster', length: '2 h 7 min', note: 'Family dinners will never feel the same.', color: '#2a2622', poster: 'hereditary' },
  { title: 'The Truman Show', year: '1998', by: 'Peter Weir', length: '1 h 43 min', note: 'Good morning, and in case I don’t see ya.', color: '#6d9cc4', poster: 'truman-show' },
  { title: 'Interstellar', year: '2014', by: 'Christopher Nolan', length: '2 h 49 min', note: 'Space, time and that soundtrack.', color: '#1e2333', poster: 'interstellar' },
  { title: 'The Conjuring', year: '2013', by: 'James Wan', length: '1 h 52 min', note: 'Hide and clap, never again.', color: '#2b2d2f', poster: 'the-conjuring' },
  { title: 'Before Sunrise', year: '1995', by: 'Richard Linklater', length: '1 h 41 min', note: 'One night in Vienna, just talking.', color: '#8a6b4e', poster: 'before-sunrise' },
  { title: 'La La Land', year: '2016', by: 'Damien Chazelle', length: '2 h 8 min', note: 'For the colour palette alone.', color: '#4d3c8e', poster: 'la-la-land' },
  { title: 'Get Out', year: '2017', by: 'Jordan Peele', length: '1 h 44 min', note: 'Never stir your tea the same way again.', color: '#3b2b26', poster: 'get-out' },
  { title: 'Spirited Away', year: '2001', by: 'Hayao Miyazaki', length: '2 h 5 min', note: 'A rewatch every year or two.', color: '#6e9a7b', poster: 'spirited-away' },
];
