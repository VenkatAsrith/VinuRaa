export interface WorkshopDocument {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  date: string;
  durationOrSchedule: string;
  location: string;
  audience: string;
  facilitators: string;
  institutionalNote?: string;
  summary: string;
  highlights: string[];
  fileUrl: string;
  fileName: string;
  fileType: 'PDF' | 'DOCX';
  fileSizeLabel: string;
  isFeaturedPdf?: boolean;
}

export const KEY_DOCUMENTS: WorkshopDocument[] = [
  {
    id: 'vikarabad-dec-04',
    index: '01',
    title: 'AI-Based Web Development Workshop Proceedings',
    subtitle: 'Vikarabad Institutional Documentation • 18-Page Report',
    date: '04 December 2026',
    durationOrSchedule: '10:45 AM – 12:50 PM (2 hrs 5 mins)',
    location: 'Vikarabad, Telangana',
    audience: 'Approximately 54 participating students',
    facilitators: 'Konam Venkat Asrith & Pendela Sunny',
    institutionalNote:
      'Under the institutional guidance of Dr. S. Viswanadha Raju, Ph.D. (CSE), Senior Professor of CSE & Principal, JNTUH University College of Engineering Sultanpur.',
    summary:
      'Comprehensive workshop proceedings covering AI-assisted website structure, iterative prompt refinement, HTML/CSS/JavaScript review, LinkedIn professional presence, and photographic documentation.',
    highlights: [
      'Idea-to-interface workflow & prompt refinement',
      'Five-dimension review of AI-generated web code',
      'LinkedIn portfolio & project framing awareness',
      'Includes Annexure A photographic documentation',
    ],
    fileUrl: '/documents/Vikarabad_AI_Web_Development_Workshop_Report_04_Dec_2026.pdf',
    fileName: 'Vikarabad_AI_Web_Development_Workshop_Report_04_Dec_2026.pdf',
    fileType: 'PDF',
    fileSizeLabel: '2.6 MB PDF',
    isFeaturedPdf: true,
  },
  {
    id: 'sangareddy-dec-01',
    index: '02',
    title: 'Practical Web Development Workshop Report',
    subtitle: 'Polytechnic College, Sangareddy • Concept to Live Web Page',
    date: '01 December 2026',
    durationOrSchedule: '1:51 PM – 3:38 PM IST',
    location: 'Sangareddy, Telangana',
    audience: 'Triple E, EC & Semiconductor Technology (SET) streams',
    facilitators: 'Konam Venkat Asrith & Pendela Sunny',
    summary:
      'Event documentation covering hands-on HTML, CSS, and JavaScript landing page building paired with ChatGPT, Google Gemini visual asset creation, deployment workflow, and first LinkedIn posts.',
    highlights: [
      'HTML, CSS & JavaScript page structure fundamentals',
      'ChatGPT & Google Gemini guided ideation & visuals',
      'Development-to-deployment workflow & LinkedIn posts',
    ],
    fileUrl: '/documents/Vinura_Web_Development_Workshop_Report_01_Dec_2026.docx',
    fileName: 'Vinura_Web_Development_Workshop_Report_01_Dec_2026.docx',
    fileType: 'DOCX',
    fileSizeLabel: '2.1 MB DOCX',
  },
  {
    id: 'shivampet-nov-28',
    index: '03',
    title: 'AI-Assisted Website Creation & Deployment Report',
    subtitle: 'Government Polytechnic College, Shivampet • Two-Session Programme',
    date: '28 November 2026',
    durationOrSchedule: '11:00 AM – 1:00 PM & 1:45 PM – 4:00 PM',
    location: 'Shivampet (Jogipet area), Sangareddy District, Telangana',
    audience: 'First-year EC, EEE, EV, Mechanical & Biomedical diploma groups',
    facilitators: 'Konam Venkat Asrith & Pendla Sunny',
    summary:
      'Two-session cross-disciplinary diploma workshop demonstrating structured prompting, smartphone-based coding via Acode mobile editor, and live deployment through Netlify.',
    highlights: [
      'Cross-branch access beyond computer science streams',
      'Mobile-first editing & preview using Acode on Android',
      'Publishing live web projects through Netlify',
    ],
    fileUrl: '/documents/AI_Assisted_Website_Workshop_Report_28_Nov_2026.docx',
    fileName: 'AI_Assisted_Website_Workshop_Report_28_Nov_2026.docx',
    fileType: 'DOCX',
    fileSizeLabel: '4.6 MB DOCX',
  },
  {
    id: 'sulthanpur-nov-21',
    index: '04',
    title: 'AI for Education — School Awareness Workshop Report',
    subtitle: 'ZPHS Sulthanpur • Classes VI–VIII & IX–X Reference Report',
    date: '21 November 2026',
    durationOrSchedule: '11:00 AM – 12:30 PM & 1:15 PM – 2:30 PM',
    location: 'ZPHS Sulthanpur',
    audience: 'School students (Classes VI–VIII and Classes IX–X)',
    facilitators: 'Konam Venkat Asrith, Nimmanagoti Rajarajeshwari & Harshitha Gargi Kondi',
    institutionalNote: 'Coordinated by Jagadish, ZPHS Sulthanpur.',
    summary:
      'Documentary and research-referenced account introducing school learners to Artificial Intelligence concepts, age-appropriate prompting, and verification-first responsible AI habits.',
    highlights: [
      'Curriculum-linked conversational AI demonstrations',
      'Prompting as a clear questioning skill',
      'UNESCO-aligned verification & safety habits',
    ],
    fileUrl: '/documents/ZPHS_Sulthanpur_AI_Education_Workshop_Report_21_Nov_2026.docx',
    fileName: 'ZPHS_Sulthanpur_AI_Education_Workshop_Report_21_Nov_2026.docx',
    fileType: 'DOCX',
    fileSizeLabel: '3.7 MB DOCX',
  },
];
