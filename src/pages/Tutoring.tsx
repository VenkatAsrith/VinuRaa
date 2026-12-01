import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Mail } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import {
  TEACHING_APPROACH,
  TUTORING_AUDIENCE,
  TUTORING_CATEGORIES,
} from '../data/learning';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import { SITE_INFO } from '../data/navigation';

export function Tutoring() {
  useDocumentMeta({
    title: 'Tutoring & Mentorship — VINURA',
    description:
      'Structured, project-based technical tutoring in HTML, CSS, JavaScript, React fundamentals, programming basics, AI tools, and portfolio building.',
    canonicalPath: '/tutoring',
  });

  const tutoringWhatsApp = buildWhatsAppUrl(
    'Hello VINURA Team, I would like to discuss my learning goals for Tutoring & Mentorship.'
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] py-16 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal immediate>
            <p className="font-mono-label flex items-center gap-2 text-xs text-[#B52F32]">
              <span>✦</span>
              <span>Tutoring &amp; Student Mentorship</span>
            </p>
          </Reveal>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatedText
                as="h1"
                immediate
                text="Learn with direction. Build with confidence."
                highlightWords={['direction', 'confidence']}
                className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
              />
              <Reveal immediate delay={0.2}>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#B8B5B0] sm:text-base">
                  Practical, conversation-driven technical mentoring for students who want to truly
                  understand what they are writing—not just copy snippets or watch endless tutorials.
                </p>
              </Reveal>
              <Reveal immediate delay={0.28}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={tutoringWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-label inline-flex items-center gap-2 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Discuss Your Learning Goals</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    to="/contact"
                    className="font-mono-label inline-flex items-center gap-2 border border-white/30 px-6 py-4 text-xs text-[#F4F1EC] transition-colors hover:border-white"
                  >
                    <span>Other Contact Options</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <ImageReveal
                src="/assets/workshops/workshop-desk-mentorship.jpg"
                alt="Mentor leaning over student desks to help debug code directly"
                aspectClass="aspect-[16/10]"
                objectPosition="50% 24%"
                cropBottomWatermark
                tag="Practical Coding Guidance"
                className="border border-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Students Can Learn */}
      <section className="border-y border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Learning Categories"
            title="Foundations first, practical execution at every step."
            highlightWords={['practical']}
            description="Every topic is taught through working code, guided debugging, and realistic project scopes tailored to where you are starting from."
            theme="light"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {TUTORING_CATEGORIES.map((cat, idx) => (
              <Reveal
                key={cat.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between border border-black/15 bg-white p-7"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#B52F32]">
                    {cat.index}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight">
                    {cat.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                    {cat.description}
                  </p>
                </div>

                <ul className="mt-6 divide-y divide-black/10 border-t border-black/10">
                  {cat.topics.map((topic) => (
                    <li key={topic} className="flex items-center justify-between py-3 text-sm">
                      <span>{topic}</span>
                      <span className="font-mono text-xs text-[#B52F32]">✦</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project-Based & Mentorship Approach */}
      <section className="bg-[#0B0B0B] py-20 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Practical Methodology"
            title="How our project-based mentorship works."
            highlightWords={['project-based']}
            theme="dark"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {TEACHING_APPROACH.map((stage, idx) => (
              <Reveal
                key={stage.number}
                delay={idx * 0.05}
                className="border border-white/15 bg-[#141211] p-5"
              >
                <span className="font-mono text-xs text-[#B52F32]">{stage.number}</span>
                <h3 className="font-display mt-3 text-xl font-bold tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#B8B5B0]">
                  {stage.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who Sessions Are For + Honest Enquiry CTA */}
      <section className="border-t border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Who These Sessions Are For"
            title="Built for students ready to move past passive watching."
            highlightWords={['passive']}
            theme="light"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TUTORING_AUDIENCE.map((item, idx) => (
              <Reveal
                key={item.label}
                delay={idx * 0.06}
                className="border border-black/15 bg-[#EAE4DA]/65 p-6"
              >
                <span className="font-mono text-xs text-[#B52F32]">0{idx + 1}</span>
                <h3 className="font-display mt-3 text-xl font-bold tracking-tight">
                  {item.label}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742]">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 border border-black/20 bg-[#0B0B0B] p-8 text-[#F4F1EC] sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <p className="font-mono-label text-[11px] text-[#B52F32]">
                Start a Conversation
              </p>
              <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Tell us what you want to learn or build next.
              </h3>
              <p className="mt-2.5 text-sm text-[#B8B5B0]">
                Session structure and pacing are discussed directly based on your current skill
                level and learning goals.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={tutoringWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-label inline-flex items-center gap-2 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp VINURA</span>
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="font-mono-label inline-flex items-center gap-2 border border-white/25 px-6 py-4 text-xs text-[#F4F1EC] transition-colors hover:border-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Us</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
