export interface WorkshopDetailItem {
  label: string;
  value: string;
}

export interface WorkshopCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusPoints: string[];
  audience: string;
  mode: string;
}

export type GalleryCategory = 'All' | 'Live Sessions' | 'Hands-On & Q&A' | 'Campus & Faculty';

export interface WorkshopGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
  category: Exclude<GalleryCategory, 'All'>;
  objectPosition: string;
  cropBottomWatermark?: boolean;
  layoutClass: string;
  aspectClass: string;
}

export const FEATURED_WORKSHOP = {
  eyebrow: 'Featured Workshop • Flagship Session',
  title: 'AI-Powered Web Development',
  subtitle: 'From Development to Deployment.',
  description:
    'Discover how to build, develop, deploy and share websites using HTML, CSS, JavaScript and modern AI-powered development tools.',
  image: {
    src: '/assets/workshops/workshop-html-netlify-session.jpg',
    alt: 'VINURA workshop session teaching index.html and Netlify deployment on the whiteboard while students follow along',
    objectPosition: '50% 42%',
  },
  breakdown: [
    'Understand how websites work.',
    'Learn HTML, CSS and JavaScript fundamentals.',
    'Use AI tools to accelerate website development.',
    'Build small functional projects.',
    'Develop using laptops or mobile phones.',
    'Deploy projects and generate live website links.',
    'Share projects with friends and classmates.',
    'Discover how LinkedIn helps students build a professional identity.',
  ],
  details: [
    { label: 'Duration', value: 'Approximately 2–3 hours' },
    { label: 'Mode', value: 'Offline, hands-on learning' },
    { label: 'Audience', value: 'Polytechnic and college students' },
    { label: 'Proposed participation fee', value: '₹100 per student' },
    { label: 'Availability', value: 'Institutional scheduling' },
  ] satisfies WorkshopDetailItem[],
  objectives: [
    'Demystify how browsers, HTML structure, CSS styling, and JavaScript logic fit together.',
    'Show students how to write effective prompts and collaborate with AI tools responsibly while learning fundamentals.',
    'Enable every participant—whether on a laptop or smartphone—to ship a live, shareable URL during the session.',
    'Connect practical technical output with a credible LinkedIn presence before graduation.',
  ],
  sessionStructure: [
    {
      phase: 'Part 01',
      title: 'Web Foundations & Live Demonstration',
      detail: 'How the web works, inspecting live pages, and understanding HTML, CSS, and JavaScript roles.',
    },
    {
      phase: 'Part 02',
      title: 'AI-Assisted Building Sprint',
      detail: 'Using modern AI tools to scaffold, refine, and debug a functional web project on laptop or mobile.',
    },
    {
      phase: 'Part 03',
      title: 'Deployment & Live URL Generation',
      detail: 'Publishing the built project online so every student holds a real working link they can test and share.',
    },
    {
      phase: 'Part 04',
      title: 'Sharing & LinkedIn Identity',
      detail: 'Demonstrating how to present projects clearly to peers, faculty, and on LinkedIn.',
    },
  ],
};

export const WORKSHOP_CATEGORIES: WorkshopCategory[] = [
  {
    id: 'ai-bootcamps',
    index: '01',
    title: 'AI Bootcamps',
    summary:
      'Focused practical sessions demystifying AI tools, prompt engineering workflows, and how students can apply AI responsibly to build real outputs.',
    focusPoints: [
      'AI tools in everyday engineering',
      'Structured prompting & iteration',
      'AI-assisted coding and debugging',
      'Live guided demonstrations',
    ],
    audience: 'Polytechnic & degree college students',
    mode: 'Offline interactive workshop',
  },
  {
    id: 'web-workshops',
    index: '02',
    title: 'Web Development Workshops',
    summary:
      'From blank file to live URL. Students explore HTML, CSS, and JavaScript by constructing and deploying working web pages during the session.',
    focusPoints: [
      'HTML, CSS & JavaScript essentials',
      'Mobile & laptop friendly workflows',
      'Development-to-deployment bootcamp flow',
      'Live shareable project links',
    ],
    audience: 'Beginner to intermediate student cohorts',
    mode: 'Hands-on classroom & lab sessions',
  },
  {
    id: 'college-workshops',
    index: '03',
    title: 'College & Institutional Workshops',
    summary:
      'Custom-scheduled offline technology awareness and short-duration training programmes coordinated directly with colleges, polytechnics, and departments.',
    focusPoints: [
      'Department-tailored topic framing',
      'Practical technology awareness sessions',
      'Short-duration technical training',
      'Guided group participation',
    ],
    audience: 'Polytechnics, colleges & student chapters',
    mode: 'On-campus institutional delivery',
  },
];

export const INSTITUTIONAL_PROCESS = [
  {
    step: 'Step 01',
    title: 'Institution contacts VINURA',
    description: 'Reach out via our enquiry form, WhatsApp, or phone with your institution details.',
  },
  {
    step: 'Step 02',
    title: 'Discuss student strength, departments and requirements',
    description: 'We align on cohort size, academic year, available lab or classroom setup, and student background.',
  },
  {
    step: 'Step 03',
    title: 'Finalise workshop topic, schedule and participation details',
    description: 'Confirm session duration, practical requirements, date, and participation structure.',
  },
  {
    step: 'Step 04',
    title: 'Conduct the hands-on session',
    description: 'VINURA facilitators lead live demonstrations, active student Q&A, and guided project building.',
  },
  {
    step: 'Step 05',
    title: 'Encourage students to complete and share practical projects',
    description: 'Students wrap up with live deployed links they can share with peers and showcase on LinkedIn.',
  },
];

export const WORKSHOP_GALLERY: WorkshopGalleryItem[] = [
  {
    id: 'hands-raised',
    src: '/assets/workshops/workshop-hands-raised-engagement.jpg',
    alt: 'Students enthusiastically raising their hands during an interactive VINURA classroom session',
    caption: 'Interactive classroom check-in — every student participating in live problem solving.',
    tag: 'Live Participation',
    category: 'Hands-On & Q&A',
    objectPosition: '50% 35%',
    layoutClass: 'md:col-span-6 lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'smartboard-demo',
    src: '/assets/workshops/workshop-ai-smartboard-demo.jpg',
    alt: 'VINURA facilitators demonstrating modern AI tools on a classroom smartboard',
    caption: 'Live AI tool walkthroughs on interactive classroom screens.',
    tag: 'Live Demonstration',
    category: 'Live Sessions',
    objectPosition: '50% 42%',
    layoutClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[16/10] lg:aspect-[4/3]',
  },
  {
    id: 'html-netlify-session',
    src: '/assets/workshops/workshop-html-netlify-session.jpg',
    alt: 'Whiteboard displaying index.html and live deployment in a full VINURA workshop hall',
    caption: 'From writing index.html on the whiteboard to live deployment on student devices.',
    tag: 'Build & Deploy',
    category: 'Live Sessions',
    objectPosition: '50% 40%',
    layoutClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'polytechnic-hall',
    src: '/assets/workshops/workshop-polytechnic-auditorium.jpg',
    alt: 'Packed polytechnic seminar hall attending a VINURA technical workshop',
    caption: 'Polytechnic seminar hall session — from curiosity to working web builds.',
    tag: 'College Workshop',
    category: 'Campus & Faculty',
    objectPosition: '50% 24%',
    cropBottomWatermark: true,
    layoutClass: 'md:col-span-6 lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'vikarabad-students',
    src: '/assets/workshops/vikarabad-students-participating.jpg',
    alt: 'Students actively working on smartphones during the December 4 AI-Based Web Development workshop in Vikarabad',
    caption: 'Vikarabad workshop — students building and testing web outputs on smartphones.',
    tag: 'Vikarabad • Dec 04',
    category: 'Hands-On & Q&A',
    objectPosition: '50% 45%',
    layoutClass: 'md:col-span-6 lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'vikarabad-sunny-demo',
    src: '/assets/workshops/vikarabad-sunny-mobile-demo.jpg',
    alt: 'Pendela Sunny demonstrating mobile-assisted web development to attentive students in Vikarabad',
    caption: 'Demonstrating mobile-accessible AI web workflows live in the Vikarabad classroom.',
    tag: 'Mobile Workflow',
    category: 'Live Sessions',
    objectPosition: '50% 35%',
    layoutClass: 'md:col-span-6 lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'desk-mentoring',
    src: '/assets/workshops/workshop-desk-mentorship.jpg',
    alt: 'Venkat Asrith guiding polytechnic students directly at their desks during the practical build phase',
    caption: 'One-to-one desk guidance as students test code on phones and laptops.',
    tag: 'Hands-On Guidance',
    category: 'Hands-On & Q&A',
    objectPosition: '50% 22%',
    cropBottomWatermark: true,
    layoutClass: 'md:col-span-6 lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'linkedin-session',
    src: '/assets/events/event-linkedin-profile-demo.jpg',
    alt: 'VINURA founders presenting LinkedIn profile building to students on the projector screen',
    caption: 'Walking students through how LinkedIn turns classroom projects into a public portfolio.',
    tag: 'Digital Identity',
    category: 'Live Sessions',
    objectPosition: '50% 24%',
    cropBottomWatermark: true,
    layoutClass: 'md:col-span-6 lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'interactive-qa',
    src: '/assets/workshops/workshop-interactive-qa.jpg',
    alt: 'Students asking questions while Venkat Asrith facilitates an open Q&A in front of the smartboard',
    caption: 'Open conversation where students question, test, and verify concepts live.',
    tag: 'Student Dialogue',
    category: 'Hands-On & Q&A',
    objectPosition: '50% 35%',
    layoutClass: 'md:col-span-6 lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'faculty-welcome',
    src: '/assets/events/event-faculty-welcome.jpg',
    alt: 'Institution faculty coordinators welcoming VINURA facilitator at a campus workshop',
    caption: 'Working closely with college faculty and department heads on campus.',
    tag: 'Campus Collaboration',
    category: 'Campus & Faculty',
    objectPosition: '50% 22%',
    cropBottomWatermark: true,
    layoutClass: 'md:col-span-6 lg:col-span-5',
    aspectClass: 'aspect-[16/10]',
  },
];

export const WORKSHOP_TOPIC_OPTIONS = [
  'AI-Powered Web Development (2–3 hrs)',
  'AI Tools & Prompt Engineering Awareness',
  'HTML, CSS & JavaScript Practical Bootcamp',
  'Development-to-Deployment Student Session',
  'Custom Institutional / Polytechnic Workshop',
];
