import { ArrowUpRight, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';
import { ImageReveal } from '../components/ImageReveal';
import { ABOUT_COPY, TEAM_MEMBERS } from '../data/team';
import { SITE_INFO } from '../data/navigation';

export function About() {
  useDocumentMeta({
    title: 'About VINURA — Team, Vision & Approach',
    description:
      'Meet Konam Venkat Asrith and Pendela Sunny—the team behind VINURA’s practical technology workshops, AI bootcamps, and student mentorship.',
    canonicalPath: '/about',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B0B0B] py-14 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal immediate>
            <p className="font-mono-label flex items-center gap-2 text-xs text-[#B52F32]">
              <span>✦</span>
              <span>{ABOUT_COPY.eyebrow}</span>
            </p>
          </Reveal>

          <AnimatedText
            as="h1"
            immediate
            text={ABOUT_COPY.heading}
            highlightWords={['explore', 'build']}
            className="font-display mt-6 max-w-5xl text-3xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
          />

          <Reveal immediate delay={0.2}>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B8B5B0] sm:mt-7 sm:text-lg">
              {ABOUT_COPY.description}
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ImageReveal
                src={ABOUT_COPY.teamPhoto.src}
                alt={ABOUT_COPY.teamPhoto.alt}
                aspectClass="aspect-[16/9]"
                objectPosition={ABOUT_COPY.teamPhoto.objectPosition}
                cropBottomWatermark
                tag="VINURA Workshop Facilitation"
                className="border border-white/15"
              />
            </div>

            <Reveal delay={0.14} className="flex flex-col justify-between border border-white/15 bg-[#141211] p-6 lg:col-span-4">
              <div>
                <p className="font-mono-label text-[10px] text-[#B52F32]">Brand Identity</p>
                <div className="mt-4 overflow-hidden border border-white/15 bg-[#111111] p-3">
                  <img
                    src={SITE_INFO.assets.logo}
                    alt="VINURA official logo"
                    className="h-20 w-auto object-contain"
                  />
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[#B8B5B0]">
                  Rooted in the philosophy of <strong className="text-[#F4F1EC]">VINURA</strong>—turning attentive listening and hands-on design craft into practical, student-centered technology learning.
                </p>
              </div>

              <div className="mt-6 border-t border-white/12 pt-4">
                <p className="font-mono-label text-[10px] text-[#B52F32]">
                  {SITE_INFO.tagline}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="border-y border-black/15 bg-[#F4F1EC] py-16 text-[#0B0B0B] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <p className="font-mono-label text-xs text-[#B52F32]">✦ The Team</p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl">
              People behind the sessions.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal
                key={member.id}
                delay={idx * 0.1}
                className="grid gap-6 border border-black/15 bg-white p-5 sm:grid-cols-12 sm:items-center sm:p-6"
              >
                <div className="overflow-hidden border border-black/15 bg-[#0B0B0B] sm:col-span-5">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={member.image.src}
                      alt={member.image.alt}
                      style={{ objectPosition: member.image.objectPosition }}
                      className={`h-full w-full object-cover ${member.image.scaleClass ?? ''}`}
                    />
                  </div>
                </div>

                <div className="sm:col-span-7">
                  <p className="font-mono-label text-[10px] text-[#B52F32]">
                    {member.role}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">
                    {member.bio}
                  </p>

                  <div className="mt-5 border-t border-black/12 pt-4">
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-label inline-flex min-h-[36px] items-center gap-2 text-xs text-[#0B0B0B] transition-colors hover:text-[#B52F32]"
                    >
                      <Linkedin className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/workshops#enquire"
              className="font-mono-label inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] hover:bg-[#7F1D20]"
            >
              <span>Organise a Workshop</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="font-mono-label inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#0B0B0B] px-6 py-4 text-xs font-medium text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#F4F1EC]"
            >
              <span>Get in Touch</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
