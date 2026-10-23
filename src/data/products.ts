export type Status = 'Live' | 'Beta' | 'Coming soon' | 'In development';

export interface Product {
  id: string;
  name: string;
  status: Status;
  tagline: string;
  /** Plain paragraphs, real facts only. */
  description: string[];
  platform: string;
  price?: string;
  /** Public site. Omit for products without one; they are not linked. */
  url?: string;
  linkText?: string;
  /** Where the product's privacy policy and terms live. */
  legal?: { privacy: string; terms: string };
  /** Tile glaze (the product's own colour) and the lighter or darker tint for the corner ornaments. */
  glaze: string;
  ornament: string;
  /** Real product icon, or a hand-drawn mark when no logo exists. */
  icon?: { src: string; alt: string; width: number; height: number; size: number; feather?: boolean };
  mark?: { kind: 'film'; color: string; label: string };
}

export const products: Product[] = [
  {
    id: 'powerlifter',
    name: 'powerlifter.app',
    status: 'Live',
    tagline: 'Excel in coaching, not in spreadsheets.',
    description: [
      'Ascend is powerlifting coaching software for coaches and athletes. Build training programs, track RPE and e1RM, plan meets and manage your athletes in one place.',
    ],
    platform: 'Web app',
    price: 'Free for up to 3 athletes. Paid plans from €29/month, and every plan includes every feature.',
    url: 'https://powerlifter.app',
    linkText: 'Visit powerlifter.app',
    legal: { privacy: 'https://powerlifter.app/privacy-policy', terms: 'https://powerlifter.app/terms-of-service' },
    glaze: '#1b1e2b',
    ornament: '#0ea5e9',
    icon: { src: '/products/ascend.webp', alt: 'Ascend logo', width: 384, height: 319, size: 50 },
  },
  {
    id: 'notpaper',
    name: 'NotPaper',
    status: 'Beta',
    tagline: 'An inbox that reads your paperwork.',
    description: [
      'Forward an email, upload a PDF or connect a mailbox. NotPaper works out what each document is, pulls out the dates, amounts and names, and keeps the original file.',
      'Mailbox access is read-only, your documents are not used to train AI, and each file is encrypted with its own key.',
    ],
    platform: 'Web app',
    price: 'Free while in beta.',
    url: 'https://notpaper.app',
    linkText: 'Visit notpaper.app',
    legal: { privacy: 'https://notpaper.app/privacy', terms: 'https://notpaper.app/tos' },
    glaze: '#0076ec',
    ornament: '#8cc2fa',
    icon: { src: '/products/notpaper.svg', alt: 'NotPaper logo', width: 135, height: 175, size: 36 },
  },
  {
    id: 'legate',
    name: 'Legate',
    status: 'Coming soon',
    tagline: 'Local-first email and documents for macOS.',
    description: [
      'One private, searchable archive of your inbox and files, understood by on-device AI and stored entirely on your Mac.',
      'No backend, no account, no telemetry.',
    ],
    platform: 'macOS (Apple Silicon)',
    url: 'https://getlegate.app',
    linkText: 'Visit getlegate.app',
    legal: { privacy: 'https://getlegate.app/privacy', terms: 'https://getlegate.app/terms' },
    glaze: '#2b3f8f',
    ornament: '#97a6e0',
    icon: { src: '/products/legate.webp', alt: 'Legate app icon', width: 384, height: 384, size: 46 },
  },
  {
    id: 'quant-practice',
    name: 'Quant Practice Pro',
    status: 'In development',
    tagline: 'Ace your quant finance interview.',
    description: [
      'Practise quant interview questions with spaced repetition and mental math drills, and follow learning paths across the core topics.',
    ],
    platform: 'iOS and Android, coming soon',
    legal: { privacy: '/privacy#quant-practice-pro', terms: '/terms' },
    glaze: '#080d1a',
    ornament: '#3d6a93',
    icon: { src: '/products/quant-practice.webp', alt: 'Quant Practice Pro app icon', width: 384, height: 384, size: 84, feather: true },
  },
  {
    id: 'clipspace',
    name: 'clipspace',
    status: 'In development',
    tagline: 'Make one video together, a few seconds at a time.',
    description: [
      'Start a project, record short clips with the in-app camera or import them from your photos, and invite friends by link or QR code to add their own.',
      'clipspace plays the clips back as one timeline and exports them as a single video.',
    ],
    platform: 'iPhone, coming soon',
    glaze: '#d8c3a2',
    ornament: '#7a5634',
    mark: { kind: 'film', color: '#7a5634', label: 'clipspace mark: a short strip of film' },
  },
];
