import type { ImageMetadata } from 'astro';
import lupa from '../assets/work/lupa.png';
import loqal from '../assets/work/loqal-card.png';
import styledrop from '../assets/work/styledrop.png';
import nexa from '../assets/work/nexa.png';
import shelf from '../assets/work/shelf.png';
import linkedinPhoto from '../assets/avatars/linkedin.jpg';
import xPhoto from '../assets/avatars/x.jpg';

export const email = 'korovera@gmail.com';
/** Email links open a draft that's already started. */
export const mailto = `mailto:${email}?subject=${encodeURIComponent('Job opportunity')}&body=${encodeURIComponent('Hey Vera,\n\nI have a job opportunity for you. ')}`;

/** Hover card shown above/below a pill (Figma: "Link preview / … (hover)"). */
export interface LinkPreview {
  platform: 'linkedin' | 'x';
  subtitle: string;
  action: string;
  /** Profile photo as shown on that platform. */
  photo: ImageMetadata;
  /** Optional counts, e.g. [['500+', 'connections']]. Left out until real numbers are provided. */
  stats?: [string, string][];
}

export interface ContactLink {
  label: string;
  href: string;
  external: boolean;
  preview?: LinkPreview;
}

export const links: ContactLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/vera-konovalov-2aa2a5238/',
    external: true,
    preview: { platform: 'linkedin', subtitle: 'Product Designer at Lupa', action: 'Connect', photo: linkedinPhoto },
  },
  {
    label: 'X',
    href: 'https://x.com/VeraKorovera',
    external: true,
    preview: { platform: 'x', subtitle: '@VeraKorovera', action: 'Follow', photo: xPhoto },
  },
  { label: 'CV', href: 'https://a9186e17-4492-4ca2-a5ca-a200a8502e67.filesusr.com/ugd/07fb46_add02ec4fbce4124a72d9904a1e9dfae.pdf', external: true },
  { label: 'Email', href: mailto, external: false },
];

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  image: ImageMetadata;
  imageAlt: string;
  size: 'wide' | 'half';
  /** Walkthrough recorded from the clickable prototype (in public/); `dark` is the same take on the dark colour.
   *  Plays on hover on desktop and autoplays on touch screens, unless `always`: then it is the card's picture and loops whenever it is on screen. */
  video?: { src: string; poster: string; dark?: { src: string; poster: string }; always?: boolean };
  /** Card colour when it differs from the project's --card-<slug> token (e.g. to match a video's background). */
  cardBg?: string;
  /** Left off the home page until the case can be shared (Lupa: the new app is in beta). */
  hidden?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'lupa',
    title: 'Lupa',
    tags: ['iOS', 'Web', 'Current role'],
    description: 'Rethinking how people turn phone photos into printed books, across the iOS app and the web editor',
    image: lupa,
    imageAlt: 'Three Lupa iOS screens: home, My Books and an online book preview',
    size: 'wide',
    hidden: true,
  },
  {
    slug: 'loqal',
    title: 'LOQAL',
    tags: ['iOS', '2025–2026'],
    description: 'Israel’s first platform where one order can hold items from different local stores: one cart, one checkout, one courier',
    image: loqal,
    imageAlt: 'Two LOQAL iOS screens: home with categories and the LOQAL+ banner, and a cart where one courier collects from two stores',
    size: 'half',
    // two still phones on the LOQAL colour, unlike StyleDrop's single looping phone (scripts/loqal-card.mjs)
  },
  {
    slug: 'styledrop',
    title: 'StyleDrop',
    tags: ['iOS', 'Startup MVP'],
    description: 'A fashion app that sells styled capsules instead of single items. MVP shipped in two months',
    image: styledrop,
    imageAlt: 'Two StyleDrop iOS screens: capsule feed and a full-screen look',
    size: 'half',
    // the same feed walkthrough as in the case study, looping as the card's picture
    video: { src: '/work/case/sd-feed.mp4', poster: '/work/case/sd-feed-poster.jpg', dark: { src: '/work/case/sd-feed-dark.mp4', poster: '/work/case/sd-feed-dark-poster.jpg' }, always: true },
    cardBg: 'var(--bg-surface)',
  },
  {
    slug: 'nexa',
    title: 'Nexa',
    tags: ['Web', 'UI practice'],
    description: 'A finance home screen that tells a CFO in 30 seconds whether everything is fine, with AI insights for what needs attention',
    image: nexa,
    imageAlt: 'The Nexa finance dashboard: cash balance, KPI cards and cash flow',
    size: 'wide',
  },
  {
    slug: 'shelf',
    title: 'shelf',
    tags: ['Web', 'Whiteboard challenge'],
    description: 'A self-publishing flow that takes a first-time author from an empty library to a book in the store',
    image: shelf,
    imageAlt: 'The shelf book wizard: a checklist of steps on the left, title, description and category on the right',
    size: 'wide',
    hidden: true, // off the home page while the case is reworked in Figma
  },
];
