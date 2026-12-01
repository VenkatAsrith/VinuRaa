export interface NavLinkItem {
  label: string;
  to: string;
  sectionId?: string;
}

export const SITE_INFO = {
  brandName: 'VINURA',
  tagline: 'Learn by Building. Grow by Creating.',
  secondaryTaglines: [
    'Technology makes more sense when you build with it.',
    'From curiosity to creation.',
    'Learn the tools. Build the projects. Share the outcome.',
    'Real skills. Practical sessions. Visible results.',
  ],
  originalTagline: 'Every story starts with someone who listens',
  phoneDisplay: '+91 91218 57591',
  phoneHref: 'tel:+919121857591',
  whatsappHref: 'https://wa.me/919121857591',
  whatsappNumber: '919121857591',
  email: 'venkatasrith29@gmail.com',
  emailHref: 'mailto:venkatasrith29@gmail.com',
  assets: {
    favicon: '/assets/brand/vinura-logo.jpg',
    logo: '/assets/brand/vinura-logo.jpg',
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/', sectionId: 'top' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Tutoring', to: '/tutoring' },
  { label: 'Our Approach', to: '/#our-approach', sectionId: 'our-approach' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
