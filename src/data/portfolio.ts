import krishiImg from '../assets/krishi.jpg';
import univaultImg from '../assets/univault.jpg';
import evImg from '../assets/ev.jpg';

export interface ProjectItem {
  id: number;
  className: string;
  category: string;
  cardCaption: [string, string];
  cardMeta: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  eyebrow: string;
  title: string;
  summary: string;
  description: string;
  focus: string;
  space: string;
  href: string;
  caseLinkSrOnly?: string;
}

export interface ExperienceItem {
  date: string;
  title: string;
  org: string;
  current?: boolean;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ToolItem {
  label: string;
  symbol?: string;
  symbolClassName: string;
  isFigmaMark?: boolean;
}

export interface FieldworkPhoto {
  src: string;
  alt: string;
  caption: string;
  detail?: string;
  position?: string;
}

export const SITE = {
  name: 'Sahil Sharma',
  email: 'sahilsharma80598@gmail.com',
  location: 'Delhi, India',
  role: 'Product & UX Intern at BondsPe',
  resumeUrl: 'https://drive.google.com/file/d/1XcoR-PtN1K09txHzCzA0KKp6W1Xxs4oC/view?usp=drive_link',
  behanceUrl: 'https://www.behance.net/sahilsharma_7',
  linkedinUrl: 'https://www.linkedin.com/in/sahilsharmabhardwaj/',
  mediumUrl: 'https://medium.com/@Sahil_Sharma_Bhardwaj',
  articleUrl: 'https://medium.com/@Sahil_Sharma_Bhardwaj/the-pantone-paradox-0d9429189eff',
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    className: 'card-krishi',
    category: 'INCLUSIVE DESIGN',
    cardCaption: ['Making soil-health guidance', 'easier to understand.'],
    cardMeta: 'AgriTech · UX research',
    image: krishiImg,
    width: 1200,
    height: 858,
    alt: 'Krishi Mitra: Soil and Crop Guidance, original case-study cover',
    eyebrow: '01 / PEOPLE BEFORE PIXELS',
    title: 'Krishi Mitra',
    summary: 'Useful information means little if it’s difficult to use.',
    description:
      'Soil-health guidance for Punjab’s farmers, designed around rural users with low digital literacy. A study in making the next step clearer through visual cues and icon-led navigation.',
    focus: 'UX research · User flows · Interface design',
    space: 'Agriculture · Inclusive design',
    href: 'https://www.behance.net/gallery/240566229/Krishi-Mitra',
    caseLinkSrOnly: ': Krishi Mitra on Behance, opens in a new tab',
  },
  {
    id: 1,
    className: 'card-univault',
    category: 'PRODUCT DESIGN',
    cardCaption: ['A home for the documents', 'that are hard to keep track of.'],
    cardMeta: 'Organisation · UI design',
    image: univaultImg,
    width: 1400,
    height: 788,
    alt: 'UniVault original product design case-study cover',
    eyebrow: '02 / FINDING ORDER',
    title: 'UniVault',
    summary: 'Less searching for paperwork. More getting on with life.',
    description:
      'A product design exploration bringing bills and warranties into one place. Thinking through how important documents are organised, found and managed.',
    focus: 'Product thinking · Prototyping · Interface design',
    space: 'Document management · Digital products',
    href: 'https://www.behance.net/gallery/235879347/UniVault',
    caseLinkSrOnly: ': UniVault on Behance, opens in a new tab',
  },
  {
    id: 2,
    className: 'card-ev',
    category: 'MOBILITY',
    cardCaption: ['A clearer route through', 'the EV charging experience.'],
    cardMeta: 'Mobility · UX research',
    image: evImg,
    width: 1400,
    height: 996,
    alt: 'EV Sarathi original electric-vehicle experience case-study cover',
    eyebrow: '03 / TWO SIDES OF A JOURNEY',
    title: 'EV Sarathi',
    summary: 'A charging journey has more than one point of view.',
    description:
      'Exploring the needs of EV drivers and station operators. Empathy mapping, user flows and wireframes help frame a dual-sided charging platform.',
    focus: 'Discovery · Empathy mapping · Wireframes',
    space: 'Electric mobility · Service experience',
    href: 'https://www.behance.net/gallery/230893957/Enhancing-the-Experience-of-EV',
    caseLinkSrOnly: ': EV Sarathi on Behance, opens in a new tab',
  },
  {
    id: 3,
    className: 'card-greenre',
    category: 'SUSTAINABILITY',
    cardCaption: ['Designing for greener', 'choices and smarter decisions.'],
    cardMeta: 'Impact · Product strategy',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/864579221996895.Y3JvcCwxMjU1LDk4MiwyNyww.jpg',
    width: 1400,
    height: 788,
    alt: 'Green-Re project preview',
    eyebrow: '04 / DESIGN WITH PURPOSE',
    title: 'Green-Re',
    summary: 'Sustainability is clearer when the decision feels easy.',
    description:
      'An exploration of how product design can encourage greener choices and more meaningful environmental action through informed interactions.',
    focus: 'Product strategy · UX principles · Interface patterns',
    space: 'Sustainability · Behaviour change',
    href: 'https://www.behance.net/gallery/221996895/Green-Re-for-Sustainability',
  },
  {
    id: 4,
    className: 'card-cloudkitchen',
    category: 'RECRUITMENT',
    cardCaption: ['Reducing hiring friction', 'for a fragmented workforce.'],
    cardMeta: 'Hiring · Service design',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/3e179d230875115.Y3JvcCwyMTU4LDE2ODgsNDIyLDA.jpg',
    width: 1400,
    height: 788,
    alt: 'Cloud Kitchen Hiring project preview',
    eyebrow: '05 / BRIDGING GAPS',
    title: 'Cloud Kitchen Hiring',
    summary: 'The right service design can reduce friction in high-turnover hiring.',
    description:
      'Reframing recruitment for cloud kitchen staff so applicants and operators can move through the process with more clarity and trust.',
    focus: 'Service design · Journey mapping · UX flows',
    space: 'Hiring · Operations',
    href: 'https://www.behance.net/gallery/230875115/Bridge-the-Gap-of-Cloud-kitchens-staff-Hiring',
  },
  {
    id: 5,
    className: 'card-voice',
    category: 'AI / VOICE',
    cardCaption: ['Context and convenience', 'in a voice-first assistant.'],
    cardMeta: 'AI · Conversational UX',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/24b22b222003643.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png',
    width: 1400,
    height: 788,
    alt: 'Smart Voice Assistant project preview',
    eyebrow: '06 / USEFUL INTELLIGENCE',
    title: 'Smart Voice Assistant',
    summary: 'Voice interaction works best when it feels calm and useful.',
    description:
      'Designing a voice assistant that makes everyday action easier, with clarity and support at the centre of the experience.',
    focus: 'Conversational UX · Wireflows · Prototyping',
    space: 'AI assistants · User experience',
    href: 'https://www.behance.net/gallery/222003643/Smart-Voice-Assistant',
  },
];

/* Add only real fieldwork photos. No section appears until photos are supplied.
   Generated decorative illustrations must never be presented as research evidence. */
export const FIELDWORK_PHOTOS: FieldworkPhoto[] = [];

export const EXPERIENCE: ExperienceItem[] = [
  {
    date: 'FEB 2026 — PRESENT',
    title: 'Product & UX Intern',
    org: 'BondsPe · Delhi',
    current: true,
  },
  {
    date: '2024 — PRESENT',
    title: 'Master of Design · UX',
    org: 'Chitkara University',
  },
  {
    date: 'JAN — APR 2022',
    title: 'Frontend Developer Intern',
    org: 'ThinkNEXT Technologies',
  },
  {
    date: '2019 — 2023',
    title: 'Computer Applications · BCA',
    org: 'Kurukshetra University',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Listen first.',
    description: 'Understand the person before reaching for a solution.',
  },
  {
    number: '02',
    title: 'Make it clear.',
    description: 'Give every detail a reason, and every next step a little less friction.',
  },
  {
    number: '03',
    title: 'Follow through.',
    description: 'Care about the idea, the execution, and everything in between.',
  },
];

export const DESIGN_TOOLS: ToolItem[] = [
  { label: 'Figma Design', symbolClassName: 'tool-symbol figma-symbol', isFigmaMark: true },
  { label: 'FigJam', symbol: '↗', symbolClassName: 'tool-symbol symbol-yellow' },
  { label: 'Figma Slides', symbol: '▤', symbolClassName: 'tool-symbol symbol-lilac' },
  { label: 'Figma Draw', symbol: '⌁', symbolClassName: 'tool-symbol symbol-blue' },
  { label: 'Figma Buzz', symbol: '✳', symbolClassName: 'tool-symbol symbol-peach' },
  { label: 'Dev Mode', symbol: '</>', symbolClassName: 'tool-symbol symbol-green' },
  { label: 'Illustrator', symbol: 'Ai', symbolClassName: 'tool-symbol symbol-illustrator' },
  { label: 'Webflow', symbol: 'W', symbolClassName: 'tool-symbol symbol-blue' },
];

export const CODE_MOTION_TOOLS: ToolItem[] = [
  { label: 'Figma Make', symbol: '✦', symbolClassName: 'tool-symbol symbol-peach' },
  { label: 'Lovable', symbol: '♥', symbolClassName: 'tool-symbol symbol-pink' },
  { label: 'Cursor', symbol: '↖', symbolClassName: 'tool-symbol symbol-charcoal' },
  { label: 'Blender', symbol: '◎', symbolClassName: 'tool-symbol symbol-peach' },
  { label: 'After Effects', symbol: 'Ae', symbolClassName: 'tool-symbol symbol-effects' },
  { label: 'Figma Motion', symbol: '↝', symbolClassName: 'tool-symbol symbol-green' },
  { label: 'Figma Weave', symbol: '⌘', symbolClassName: 'tool-symbol symbol-lilac' },
  { label: 'Figma Sites', symbol: '▱', symbolClassName: 'tool-symbol symbol-blue' },
];

export const pad2 = (value: number): string => String(value).padStart(2, '0');
