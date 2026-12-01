import { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { TEACHING_APPROACH } from '../data/learning';

export function LearningProcess() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = TEACHING_APPROACH[activeIndex];

  return (
    <section
      id="our-approach"
      className="border-y border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How We Teach"
          title="Understand it. Build it. Make it yours."
          highlightWords={['Build']}
          description="Every VINURA workshop and mentoring track follows five deliberate steps so concepts stick through real execution."
          theme="light"
        />

        {/* Horizontal interactive 5-step timeline on desktop, clean vertical cards on mobile */}
        <div className="mt-14 grid gap-3 lg:grid-cols-5">
          {TEACHING_APPROACH.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative flex cursor-pointer flex-col justify-between border p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B52F32] ${
                  isActive
                    ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#F4F1EC]'
                    : 'border-black/15 bg-[#EAE4DA]/65 text-[#0B0B0B] hover:border-black/40 hover:bg-[#EAE4DA]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-label text-xs ${
                      isActive ? 'text-[#B52F32]' : 'text-[#5D5A56]'
                    }`}
                  >
                    {stage.number}
                  </span>
                  <span
                    className={`h-2 w-2 transition-colors ${
                      isActive ? 'bg-[#B52F32]' : 'bg-black/20'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-2xl font-extrabold tracking-tight">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isActive ? 'text-[#B8B5B0]' : 'text-[#5D5A56]'
                    }`}
                  >
                    {stage.summary}
                  </p>
                </div>

                {isActive && (
                  <motion.div
                    layoutId="vinura-process-bar"
                    className="mt-5 h-[2px] w-full bg-[#B52F32]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Expanded detail bar for active stage */}
        <Reveal className="mt-6">
          <div className="grid items-center gap-6 border border-black/15 bg-[#EAE4DA] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-label text-xs text-[#B52F32]">
                Stage {activeStage.number} — {activeStage.title}
              </p>
              <h4 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B0B0B]">
                {activeStage.summary}
              </h4>
            </div>
            <div className="lg:col-span-8">
              <p className="text-sm leading-relaxed text-[#3F3C38] sm:text-base">
                {activeStage.detail}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
