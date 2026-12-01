import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import { WHAT_WE_DO } from '../data/learning';

export function WhatWeDo() {
  const [workshops, tutoring] = WHAT_WE_DO;

  return (
    <section
      id="what-we-do"
      className="bg-[#0B0B0B] py-20 text-[#F4F1EC] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Learning that moves beyond the classroom."
          highlightWords={['beyond']}
          description="Two connected tracks—structured institutional workshops and personal technical mentoring—built around real code and visible output."
          theme="dark"
        />

        {/* 01 — Workshops & Bootcamps (Photo Left, Editorial Copy Right) */}
        <div className="mt-16 grid items-center gap-10 border-t border-white/15 pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ImageReveal
              src={workshops.image.src}
              alt={workshops.image.alt}
              aspectClass="aspect-[16/10]"
              objectPosition={workshops.image.objectPosition}
              cropBottomWatermark={workshops.image.cropBottomWatermark}
              tag="01 / Institutional & Campus Sessions"
              className="border border-white/15"
            />
          </div>

          <Reveal className="lg:col-span-5">
            <span className="font-mono-label text-xs text-[#B52F32]">
              {workshops.index} — Offering
            </span>
            <h3 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
              {workshops.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#B8B5B0] sm:text-base">
              {workshops.description}
            </p>

            <ul className="mt-7 divide-y divide-white/12 border-y border-white/12">
              {workshops.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3 text-sm text-[#F4F1EC]"
                >
                  <span>{item}</span>
                  <span className="font-mono text-xs text-[#B52F32]">✦</span>
                </li>
              ))}
            </ul>

            <Link
              to={workshops.ctaTo}
              className="font-mono-label mt-8 inline-flex items-center gap-2.5 bg-[#B52F32] px-6 py-3.5 text-xs font-medium text-[#F4F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D04245]"
            >
              <span>{workshops.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        {/* 02 — Tutoring & Mentorship (Editorial Copy Left, Photo Right) */}
        <div className="mt-20 grid items-center gap-10 border-t border-white/15 pt-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <span className="font-mono-label text-xs text-[#B52F32]">
              {tutoring.index} — Offering
            </span>
            <h3 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
              {tutoring.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#B8B5B0] sm:text-base">
              {tutoring.description}
            </p>

            <ul className="mt-7 divide-y divide-white/12 border-y border-white/12">
              {tutoring.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-3 text-sm text-[#F4F1EC]"
                >
                  <span>{item}</span>
                  <span className="font-mono text-xs text-[#B52F32]">✦</span>
                </li>
              ))}
            </ul>

            <Link
              to={tutoring.ctaTo}
              className="font-mono-label mt-8 inline-flex items-center gap-2.5 border border-white/30 px-6 py-3.5 text-xs font-medium text-[#F4F1EC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B52F32] hover:bg-[#B52F32]"
            >
              <span>{tutoring.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <ImageReveal
              src={tutoring.image.src}
              alt={tutoring.image.alt}
              aspectClass="aspect-[16/10]"
              objectPosition={tutoring.image.objectPosition}
              tag="02 / Guided Student Learning"
              className="border border-white/15"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
