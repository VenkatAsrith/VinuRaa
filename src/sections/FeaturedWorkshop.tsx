import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import { FEATURED_WORKSHOP } from '../data/workshops';
import { SITE_INFO } from '../data/navigation';

export function FeaturedWorkshop() {
  return (
    <section
      id="featured-workshop"
      className="border-y border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={FEATURED_WORKSHOP.eyebrow}
          title={`${FEATURED_WORKSHOP.title} ${FEATURED_WORKSHOP.subtitle}`}
          highlightWords={['Deployment']}
          description={FEATURED_WORKSHOP.description}
          theme="light"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real session photograph + 8-point practical breakdown */}
          <div className="lg:col-span-7">
            <ImageReveal
              src={FEATURED_WORKSHOP.image.src}
              alt={FEATURED_WORKSHOP.image.alt}
              aspectClass="aspect-[16/10]"
              objectPosition={FEATURED_WORKSHOP.image.objectPosition}
              tag="Real Workshop Session • index.html & Netlify"
              className="border border-black/20"
            />

            <Reveal className="mt-10">
              <div className="flex items-center justify-between border-b border-black/15 pb-3">
                <h3 className="font-display text-2xl font-extrabold tracking-tight">
                  What Students Actually Do
                </h3>
                <span className="font-mono-label text-[11px] text-[#B52F32]">
                  8 Practical Milestones
                </span>
              </div>

              <ol className="mt-2 grid divide-y divide-black/12 sm:grid-cols-2 sm:gap-x-8">
                {FEATURED_WORKSHOP.breakdown.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-start gap-3.5 py-4 text-sm leading-relaxed text-[#0B0B0B]"
                  >
                    <span className="font-mono mt-0.5 text-xs font-medium text-[#B52F32]">
                      0{index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          {/* Right: Sticky Flagship Specification Dossier */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12} className="lg:sticky lg:top-24">
              <div className="border-t-4 border-[#B52F32] bg-[#0B0B0B] p-7 text-[#F4F1EC] sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[11px] text-[#B52F32]">
                    Workshop Dossier
                  </span>
                  <span className="font-mono-label border border-white/20 px-2.5 py-1 text-[10px] text-[#F4F1EC]">
                    Offline Hands-On
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {FEATURED_WORKSHOP.title}
                </h3>
                <p className="mt-2 text-sm text-[#B8B5B0]">
                  {FEATURED_WORKSHOP.subtitle}
                </p>

                <dl className="mt-7 divide-y divide-white/12 border-y border-white/12">
                  {FEATURED_WORKSHOP.details.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono-label text-[11px] text-[#B8B5B0]">
                        {detail.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[#F4F1EC] sm:text-right">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 space-y-2 text-xs text-[#B8B5B0]">
                  <p className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#B52F32]" aria-hidden="true" />
                    <span>Works with both laptops and student smartphones</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#B52F32]" aria-hidden="true" />
                    <span>Includes live deployment &amp; LinkedIn showcase guidance</span>
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    to="/workshops#enquire"
                    className="font-mono-label inline-flex items-center justify-center gap-2 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
                  >
                    <span>Enquire About This Workshop</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-label inline-flex items-center justify-center gap-2 border border-white/25 px-6 py-3.5 text-xs text-[#F4F1EC] transition-colors hover:border-white"
                  >
                    <span>WhatsApp Institutional Desk</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
