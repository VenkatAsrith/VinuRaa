import { Globe, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import { STUDENT_OUTCOMES } from '../data/learning';

export function StudentOutcomes() {
  const visualOutcomes = STUDENT_OUTCOMES.filter((o) => Boolean(o.imageSrc));
  const blueprintOutcomes = STUDENT_OUTCOMES.filter((o) => !o.imageSrc);

  return (
    <section className="border-y border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Student Outcomes"
          title="Not just lessons. Things you can actually show."
          highlightWords={['actually']}
          description="Practical sessions are designed around tangible outputs students can open on a phone, share with peers, and stand behind."
          theme="light"
        />

        {/* Visual Evidence Row — Real Workshop & LinkedIn Session Photos */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {visualOutcomes.map((outcome, idx) => (
            <Reveal
              key={outcome.id}
              delay={idx * 0.08}
              className="flex flex-col border border-black/15 bg-[#EAE4DA]/60"
            >
              {outcome.imageSrc && (
                <ImageReveal
                  src={outcome.imageSrc}
                  alt={outcome.imageAlt ?? outcome.title}
                  aspectClass="aspect-[16/10]"
                  objectPosition="50% 30%"
                  cropBottomWatermark={outcome.cropBottomWatermark}
                  tag={outcome.index}
                />
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono-label text-[10px] text-[#B52F32]">
                    {outcome.subtitle}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-bold tracking-tight">
                    {outcome.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4742]">
                    {outcome.description}
                  </p>
                </div>
                <p className="font-mono-label mt-5 border-t border-black/12 pt-3 text-[10px] text-[#5D5A56]">
                  Output: {outcome.artifactLabel}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tangible Output Blueprints + Intentional Placeholder for Student Project Screenshots */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {blueprintOutcomes.map((item, idx) => {
              const Icon = idx === 0 ? Globe : idx === 1 ? FolderGit2 : Sparkles;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.07}
                  className="flex flex-col justify-between border border-black/15 bg-[#F4F1EC] p-5 transition-colors hover:border-[#B52F32]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#B52F32]">
                        {item.index}
                      </span>
                      <Icon className="h-4 w-4 text-[#0B0B0B]" aria-hidden="true" />
                    </div>
                    <h4 className="font-display mt-4 text-lg font-bold tracking-tight">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#5D5A56]">
                      {item.description}
                    </p>
                  </div>
                  <p className="font-mono mt-5 border-t border-black/10 pt-3 text-[11px] text-[#0B0B0B]">
                    {item.artifactLabel}
                  </p>
                </Reveal>
              );
            })}
          </div>

          {/* Intentional Visual Slot for Future Student Project Screenshots (Never Fabricated) */}
          <Reveal
            delay={0.18}
            className="flex flex-col justify-between border border-dashed border-black/30 bg-[#EAE4DA]/50 p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[#B52F32]">
                  Project Showcase Slot
                </span>
                <Layers className="h-4 w-4 text-[#5D5A56]" aria-hidden="true" />
              </div>
              <h4 className="font-display mt-3 text-lg font-bold tracking-tight">
                Live Student Build Previews
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#5D5A56]">
                Reserved for verified student project screenshots from upcoming cohorts—keeping
                every showcased build authentic and traceable.
              </p>
            </div>
            <div className="mt-5 border border-black/12 bg-[#F4F1EC] px-3.5 py-2.5 font-mono text-[11px] text-[#5D5A56]">
              public/assets/projects/
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
