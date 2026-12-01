export interface ApproachStage {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface TutoringCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  topics: string[];
}

export interface OutcomeExample {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  artifactLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  cropBottomWatermark?: boolean;
}

export const WHAT_WE_DO = [
  {
    index: '01',
    title: 'Workshops & Bootcamps',
    description:
      'Structured, practical sessions that introduce students to modern technologies through live demonstrations, guided activities and real-world project building.',
    highlights: [
      'AI Bootcamps',
      'Web Development Workshops',
      'College Workshops',
      'Practical Technical Sessions',
    ],
    ctaLabel: 'Explore Workshops',
    ctaTo: '/workshops',
    image: {
      src: '/assets/workshops/workshop-polytechnic-closeup.jpg',
      alt: 'Students listening attentively during a VINURA polytechnic workshop in Sangareddy',
      objectPosition: '50% 14%',
      cropBottomWatermark: true,
    },
  },
  {
    index: '02',
    title: 'Tutoring & Mentorship',
    description:
      'Guided learning experiences that help students understand technical concepts, improve their coding skills, and develop confidence through practical implementation.',
    highlights: [
      'Programming Fundamentals',
      'Frontend Development',
      'AI-Assisted Development',
      'Project Guidance',
    ],
    ctaLabel: 'Explore Learning',
    ctaTo: '/tutoring',
    image: {
      src: '/assets/workshops/workshop-ai-explanation.jpg',
      alt: 'VINURA mentor explaining technical concepts directly to students',
      objectPosition: '50% 25%',
      cropBottomWatermark: false,
    },
  },
];

export const TEACHING_APPROACH: ApproachStage[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the technology and the problem.',
    detail:
      'Every session starts with why a tool or concept exists — connecting code and AI directly to real-world problems students recognize.',
  },
  {
    number: '02',
    title: 'Learn',
    summary: 'Explore concepts through demonstrations and explanations.',
    detail:
      'Instead of passive slide reading, concepts are unpacked live on screen with transparent explanations and student questions.',
  },
  {
    number: '03',
    title: 'Build',
    summary: 'Work on practical projects with guided support.',
    detail:
      'Students immediately write, edit, prompt, and debug functional projects on their laptops or smartphones with mentor support.',
  },
  {
    number: '04',
    title: 'Deploy',
    summary: 'Take the project live and understand the real development workflow.',
    detail:
      'Code doesn’t stay trapped in a local folder — students learn how publishing works and generate real live website links.',
  },
  {
    number: '05',
    title: 'Share',
    summary: 'Showcase projects, exchange ideas and build a digital presence.',
    detail:
      'Students share their live builds with classmates, mentors, and on LinkedIn to start building a visible technical identity.',
  },
];

export const TUTORING_AREAS = [
  'HTML, CSS and JavaScript',
  'React fundamentals',
  'Programming and coding basics',
  'AI tools for developers',
  'Practical website development',
  'Project building and debugging',
  'Portfolio development',
];

export const TUTORING_CATEGORIES: TutoringCategory[] = [
  {
    id: 'fundamentals',
    index: '01',
    title: 'Programming & Coding Basics',
    description:
      'Build clarity in logic, syntax, problem breakdown, and debugging habits without rushing past the core foundations.',
    topics: [
      'Core programming logic & flow',
      'Breaking down problem statements',
      'Reading errors and debugging calmly',
      'Writing clean, readable code',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Web & React Fundamentals',
    description:
      'Learn how modern interfaces are structured and styled using semantic HTML, responsive CSS, JavaScript, and React.',
    topics: [
      'HTML document structure & accessibility',
      'CSS layouts, Flexbox, Grid & responsiveness',
      'JavaScript DOM & interactive state',
      'React components, props & state fundamentals',
    ],
  },
  {
    id: 'ai-workflow',
    index: '03',
    title: 'AI Tools for Developers',
    description:
      'Understand how to use AI tools as a thinking and building partner while retaining real control over your codebase.',
    topics: [
      'Prompting for architecture and UI drafts',
      'Reviewing and verifying AI-generated code',
      'Debugging faster with AI context',
      'Avoiding blind copy-paste habits',
    ],
  },
  {
    id: 'projects-portfolio',
    index: '04',
    title: 'Project Building & Portfolio Development',
    description:
      'Move from small exercises to coherent, deployed projects you can confidently demonstrate and talk through.',
    topics: [
      'Scoping practical student projects',
      'Git & deployment workflow basics',
      'Documenting and presenting your work',
      'Structuring a technical portfolio & LinkedIn',
    ],
  },
];

export const TUTORING_AUDIENCE = [
  {
    label: 'Polytechnic & Diploma Students',
    detail: 'Students looking to bridge classroom theory with hands-on web and programming fluency.',
  },
  {
    label: 'College Beginners',
    detail: 'Learners taking their first serious step into HTML, CSS, JavaScript, React, or coding fundamentals.',
  },
  {
    label: 'Self-Taught Builders',
    detail: 'Students who follow tutorials but feel stuck when building or debugging their own independent project.',
  },
  {
    label: 'Project-Focused Learners',
    detail: 'Anyone wanting structured feedback while turning an idea into a live deployed portfolio piece.',
  },
];

export const STUDENT_OUTCOMES: OutcomeExample[] = [
  {
    id: 'deployable-website',
    index: '01',
    title: 'A website students can deploy',
    subtitle: 'HTML, CSS & JS in action',
    description:
      'Students move past theory by structuring an actual `index.html` project and understanding every piece behind what renders on screen.',
    artifactLabel: 'index.html → production bundle',
    imageSrc: '/assets/workshops/workshop-html-netlify-session.jpg',
    imageAlt: 'Whiteboard showing index.html and Netlify deployment during VINURA workshop',
  },
  {
    id: 'live-project-link',
    index: '02',
    title: 'A live project link',
    subtitle: 'Shareable on any phone or laptop',
    description:
      'Rather than leaving files unused on a device, participants publish their work to generate a live link they can open and share immediately.',
    artifactLabel: 'https://your-project.netlify.app',
  },
  {
    id: 'personal-portfolio',
    index: '03',
    title: 'A personal project portfolio',
    subtitle: 'Tangible proof of skill',
    description:
      'Tutoring and project guidance help students assemble cohesive work that demonstrates real problem-solving instead of empty bullet points.',
    artifactLabel: 'Curated student build archive',
  },
  {
    id: 'practical-experience',
    index: '04',
    title: 'Practical development experience',
    subtitle: 'Debugging & real workflow',
    description:
      'Hands-on sessions focus on writing, testing, fixing issues live, and building confidence through guided execution.',
    artifactLabel: 'Hands-on classroom & desk mentoring',
    imageSrc: '/assets/workshops/workshop-desk-mentorship.jpg',
    imageAlt: 'Mentor helping students debug and refine their work at classroom desks',
    cropBottomWatermark: true,
  },
  {
    id: 'ai-understanding',
    index: '05',
    title: 'A better understanding of AI tools',
    subtitle: 'Intentional, informed usage',
    description:
      'Students learn where AI accelerates ideation and coding, and where human judgment and fundamentals remain essential.',
    artifactLabel: 'AI-assisted workflow literacy',
  },
  {
    id: 'linkedin-presence',
    index: '06',
    title: 'A professional LinkedIn presence',
    subtitle: 'Visible digital identity',
    description:
      'Workshops explicitly walk students through how LinkedIn works and how sharing real builds helps them establish a professional footprint early.',
    artifactLabel: 'LinkedIn profile & project sharing',
    imageSrc: '/assets/events/event-linkedin-profile-demo.jpg',
    imageAlt: 'VINURA founders showing LinkedIn profile creation and project sharing on screen',
    cropBottomWatermark: true,
  },
];
