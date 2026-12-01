import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import { TUTORING_AREAS } from '../data/learning';

export function TutoringSection() {
  return (
    <section className="bg-[#11100F] py-20 text-[#F4F1EC] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tutoring & Mentorship"
          title="Learn with direction. Build with confidence."
          highlightWords={['confidence']}
          description="Personalised coding guidance and project-based mentorship for students who want to understand fundamentals deeply and ship real work."
          theme="dark"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Approach + Photo */}
          <div className="lg:col-span-6">
            <ImageReveal
              src="/assets/team/venkat-student-interaction.jpg"
              alt="Konam Venkat Asrith engaging with students across classroom desks during guided learning"
              aspectClass="aspect-[16/10]"
              objectPosition="50% 35%"
              tag="Guided Mentorship"
              className="border border-white/15"
            />

            <Reveal className="mt-7">
              <p className="text-sm leading-relaxed text-[#B8B5B0] sm:text-base">
                Rather than rushing through pre-recorded playlists or memorising theory, VINURA
                mentorship focuses on practical coding clarity—helping you write code, debug
                errors calmly, understand modern AI workflows, and assemble projects you can
                actually demonstrate.
              </p>

              <Link
                to="/tutoring"
                className="font-mono-label mt-7 inline-flex items-center gap-2.5 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
              >
                <span>Discuss Your Learning Goals</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Right: Interactive Typographic Index of Learning Areas */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="border-t border-white/15">
              <div className="flex items-center justify-between border-b border-white/15 py-3">
                <span className="font-mono-label text-[11px] text-[#B8B5B0]">
                  Core Learning Areas
                </span>
                <span className="font-mono-label text-[11px] text-[#B52F32]">
                  07 Focus Tracks
                </span>
              </div>

              <ul className="divide-y divide-white/12">
                {TUTORING_AREAS.map((area, idx) => (
                  <li key={area}>
                    <Link
                      to="/tutoring"
                      className="group flex items-center justify-between py-5 transition-colors hover:bg-white/[0.03]"
                    >
                      <div className="flex items-baseline gap-4 pr-4">
                        <span className="font-mono text-xs text-[#B52F32]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-xl font-bold tracking-tight text-[#F4F1EC] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                          {area}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#B8B5B0] transition-colors group-hover:text-[#B52F32]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
