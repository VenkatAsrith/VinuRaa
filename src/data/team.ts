export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  linkedinUrl: string;
  image: {
    src: string;
    alt: string;
    objectPosition: string;
    scaleClass?: string;
  };
}

export const ABOUT_COPY = {
  eyebrow: 'About VINURA',
  heading: 'Making technology easier to explore and more exciting to build.',
  description:
    'VINURA is a technology and learning initiative focused on practical education, workshops, AI-assisted development and digital creativity. We believe students learn best when they experiment, build real projects and experience the process of turning an idea into something tangible.',
  teamPhoto: {
    src: '/assets/team/founders-co-teaching-hall.jpg',
    alt: 'Konam Venkat Asrith and Pendela Sunny co-leading a VINURA hands-on web development session in front of students',
    objectPosition: '50% 34%',
  },
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'venkat-asrith',
    name: 'Konam Venkat Asrith',
    role: 'VINURA — Workshop & Learning Initiative',
    bio: 'Leads practical technology sessions, AI-assisted development demonstrations, and student mentorship focused on turning foundational curiosity into deployed web projects.',
    linkedinUrl: 'https://in.linkedin.com/in/venkat-asrith-konam-9a7b57284',
    image: {
      src: '/assets/workshops/workshop-ai-explanation.jpg',
      alt: 'Konam Venkat Asrith speaking with students during a VINURA workshop session',
      objectPosition: '66% 44%',
      scaleClass: 'scale-[1.75] origin-[68%_45%]',
    },
  },
  {
    id: 'pendela-sunny',
    name: 'Pendela Sunny',
    role: 'VINURA — Workshop & Learning Initiative',
    bio: 'Co-leads institutional workshops, hands-on classroom mentoring, and guided technical execution so students leave every session with working, shareable builds.',
    linkedinUrl: 'https://www.linkedin.com/in/sunny-pendela/',
    image: {
      src: '/assets/team/founders-linkedin-session.jpg',
      alt: 'Pendela Sunny presenting during a VINURA polytechnic workshop session',
      objectPosition: '43% 50%',
      scaleClass: 'scale-[2.05] origin-[43%_51%]',
    },
  },
];
