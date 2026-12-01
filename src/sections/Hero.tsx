import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';
import { SITE_INFO } from '../data/navigation';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F4F1EC] text-[#0B0B0B]"
    >
      {/* Main editorial hero composition */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-8 sm:pt-14 lg:pb-20 lg:pt-16">
        <Reveal immediate>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/15 pb-4">
            <p className="font-mono-label flex items-center gap-2 text-[10px] text-[#5D5A56] sm:text-[11px]">
              <span className="inline-block h-2 w-2 shrink-0 bg-[#B52F32]" aria-hidden="true" />
              <span>Practical Technology Education • Workshops • AI Bootcamps</span>
            </p>
            <p className="font-mono-label text-[10px] text-[#0B0B0B] sm:text-[11px]">
              {SITE_INFO.tagline}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid items-start gap-9 sm:mt-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-7">
            <AnimatedText
              as="h1"
              immediate
              text="Technology isn't just something to learn. It's something to build."
              highlightWords={['build']}
              className="font-display text-[2.2rem] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl xl:text-[4.35rem]"
            />

            <Reveal immediate delay={0.22}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#3F3C38] sm:mt-7 sm:text-lg">
                Practical workshops, AI bootcamps and guided learning experiences designed to help
                students turn ideas into real projects.
              </p>
            </Reveal>

            <Reveal immediate delay={0.3}>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  to="/workshops"
                  className="font-mono-label inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7F1D20] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B0B0B] sm:w-auto"
                >
                  <span>Explore Workshops</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/tutoring"
                  className="font-mono-label inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#0B0B0B] bg-transparent px-6 py-4 text-xs font-medium text-[#0B0B0B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B0B0B] hover:text-[#F4F1EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B52F32] sm:w-auto"
                >
                  <span>Start Learning</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Editorial brand descriptor row */}
            <Reveal immediate delay={0.38}>
              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-black/15 pt-6 sm:mt-12 sm:grid-cols-3">
                <div>
                  <p className="font-mono-label text-[10px] text-[#B52F32]">01 / Format</p>
                  <p className="mt-1 text-sm font-medium text-[#0B0B0B]">
                    Offline Hands-On Workshops
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] text-[#B52F32]">02 / Outcome</p>
                  <p className="mt-1 text-sm font-medium text-[#0B0B0B]">
                    Live Deployed Student Projects
                  </p>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] text-[#B52F32]">03 / Mentorship</p>
                  <p className="mt-1 text-sm font-medium text-[#0B0B0B]">
                    Project-Based Tutoring
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Editorial Photographic Composition */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Brand identifier plaque using uploaded VINURA logo */}
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="font-mono-label text-[10px] text-[#5D5A56]">
                  Live Classroom • Active Participation
                </span>
                <div className="bg-[#111111] px-2 py-1">
                  <img
                    src={SITE_INFO.assets.logo}
                    alt="VINURA brand logo"
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </div>

              {/* Primary Hero Photograph */}
              <div className="group relative overflow-hidden border border-black/20 bg-[#0B0B0B]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/assets/workshops/workshop-hands-raised-engagement.jpg"
                    alt="Students raising their hands enthusiastically during a VINURA workshop session"
                    loading="eager"
                    className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-white/15 bg-[#0B0B0B] px-4 py-3 text-[#F4F1EC]">
                  <span className="font-mono-label text-[10px] text-[#B8B5B0]">
                    Practical Sessions • Real Engagement
                  </span>
                  <span className="font-mono text-[10px] text-[#B52F32]">VINURA</span>
                </div>
              </div>

              {/* Overlapping editorial inset photo */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 border border-black/20 bg-[#EAE4DA] p-2 sm:-ml-8 sm:-mt-12 sm:w-64 sm:shadow-xl"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#141211]">
                  <img
                    src="/assets/workshops/workshop-html-netlify-session.jpg"
                    alt="Whiteboard displaying index.html and live deployment in a VINURA polytechnic workshop"
                    loading="eager"
                    className="h-full w-full object-cover object-[50%_40%]"
                  />
                </div>
                <p className="font-mono-label mt-2 text-[10px] text-[#0B0B0B]">
                  From index.html → Live Web URL
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Signature VINURA Crimson Marquee */}
      <div
        className="overflow-hidden border-y border-black/20 bg-[#B52F32] py-3.5 text-[#0B0B0B]"
        aria-label="VINURA core focus"
      >
        <div className="animate-marquee font-display flex items-center whitespace-nowrap text-lg font-extrabold tracking-[-0.04em] sm:text-2xl">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="px-4">Workshops</span>
              <span className="text-[#F4F1EC]" aria-hidden="true">✦</span>
              <span className="px-4">AI Bootcamps</span>
              <span className="text-[#F4F1EC]" aria-hidden="true">✦</span>
              <span className="px-4">Tutoring &amp; Mentorship</span>
              <span className="text-[#F4F1EC]" aria-hidden="true">✦</span>
              <span className="px-4">Build &amp; Deploy</span>
              <span className="text-[#F4F1EC]" aria-hidden="true">✦</span>
              <span className="px-4">Project-Based Learning</span>
              <span className="text-[#F4F1EC]" aria-hidden="true">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
