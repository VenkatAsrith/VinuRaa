import { ArrowUpRight, CheckCircle2, Clock, MapPin, Users, IndianRupee } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { WorkshopGallery } from '../sections/WorkshopGallery';
import { KeyDocumentsSection } from '../sections/KeyDocumentsSection';
import {
  FEATURED_WORKSHOP,
  INSTITUTIONAL_PROCESS,
  WORKSHOP_CATEGORIES,
} from '../data/workshops';
import { SITE_INFO } from '../data/navigation';

export function Workshops() {
  useDocumentMeta({
    title: 'Workshops & AI Bootcamps — VINURA',
    description:
      'Bring practical AI-powered web development workshops and short-duration technical bootcamps to your polytechnic or college.',
    canonicalPath: '/workshops',
  });

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#0B0B0B] py-16 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal immediate>
            <p className="font-mono-label flex items-center gap-2 text-xs text-[#B52F32]">
              <span>✦</span>
              <span>Workshops &amp; Institutional Collaborations</span>
            </p>
          </Reveal>

          <div className="mt-6 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <AnimatedText
                as="h1"
                immediate
                text="Hands-on workshops designed for real student creation."
                highlightWords={['real', 'creation']}
                className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
              />
            </div>

            <Reveal immediate delay={0.18} className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-[#B8B5B0] sm:text-base">
                VINURA partners with polytechnics, colleges, and student communities to conduct
                high-energy, practical sessions where every participant builds and deploys.
              </p>
              <button
                type="button"
                onClick={scrollToEnquiry}
                className="font-mono-label mt-6 inline-flex cursor-pointer items-center gap-2 bg-[#B52F32] px-6 py-4 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
              >
                <span>Bring a VINURA Workshop to Your Institution</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Workshop Categories */}
      <section className="border-y border-black/15 bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Workshop Categories"
            title="Focused formats for colleges and student cohorts."
            highlightWords={['colleges']}
            theme="light"
          />

          <div className="mt-14 divide-y divide-black/15 border-y border-black/15">
            {WORKSHOP_CATEGORIES.map((category, idx) => (
              <Reveal
                key={category.id}
                delay={idx * 0.06}
                className="grid gap-8 py-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs font-medium text-[#B52F32]">
                    {category.index}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {category.title}
                  </h3>
                  <p className="font-mono-label mt-3 text-[10px] text-[#5D5A56]">
                    {category.audience} • {category.mode}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-relaxed text-[#3F3C38] sm:text-base">
                    {category.summary}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <ul className="space-y-2.5 text-sm">
                    {category.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-0.5 font-mono text-xs text-[#B52F32]">✦</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured AI-Powered Web Development Bootcamp */}
      <section className="bg-[#0B0B0B] py-20 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Flagship Bootcamp"
            title="AI-Powered Web Development — From Development to Deployment."
            highlightWords={['Deployment']}
            description={FEATURED_WORKSHOP.description}
            theme="dark"
          />

          {/* Quick Spec Bar */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal className="border border-white/15 bg-[#141211] p-5">
              <Clock className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
              <p className="font-mono-label mt-3 text-[10px] text-[#B8B5B0]">Duration</p>
              <p className="mt-1 font-display text-lg font-bold">Approximately 2–3 hours</p>
            </Reveal>
            <Reveal delay={0.05} className="border border-white/15 bg-[#141211] p-5">
              <MapPin className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
              <p className="font-mono-label mt-3 text-[10px] text-[#B8B5B0]">Mode</p>
              <p className="mt-1 font-display text-lg font-bold">Offline, hands-on</p>
            </Reveal>
            <Reveal delay={0.1} className="border border-white/15 bg-[#141211] p-5">
              <Users className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
              <p className="font-mono-label mt-3 text-[10px] text-[#B8B5B0]">Audience</p>
              <p className="mt-1 font-display text-lg font-bold">Polytechnic &amp; College</p>
            </Reveal>
            <Reveal delay={0.15} className="border border-white/15 bg-[#141211] p-5">
              <IndianRupee className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
              <p className="font-mono-label mt-3 text-[10px] text-[#B8B5B0]">Proposed Fee</p>
              <p className="mt-1 font-display text-lg font-bold">₹100 per student</p>
            </Reveal>
          </div>

          {/* Learning Objectives & Session Structure */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <Reveal className="border border-white/15 bg-[#141211] p-7 lg:col-span-5">
              <p className="font-mono-label text-xs text-[#B52F32]">Learning Objectives</p>
              <h3 className="font-display mt-3 text-2xl font-extrabold tracking-tight">
                What Students Walk Away With
              </h3>
              <ul className="mt-6 space-y-4">
                {FEATURED_WORKSHOP.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm leading-relaxed text-[#B8B5B0]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B52F32]" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {FEATURED_WORKSHOP.sessionStructure.map((part, idx) => (
                <Reveal
                  key={part.phase}
                  delay={idx * 0.06}
                  className="flex flex-col justify-between border border-white/15 bg-[#141211] p-6"
                >
                  <div>
                    <span className="font-mono-label text-[11px] text-[#B52F32]">
                      {part.phase}
                    </span>
                    <h4 className="font-display mt-2.5 text-xl font-bold tracking-tight">
                      {part.title}
                    </h4>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#B8B5B0]">{part.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workshop Gallery */}
      <WorkshopGallery showFooterCta={false} />

      {/* Official Proceedings & Reports */}
      <KeyDocumentsSection />

      {/* 5-Step Institutional Collaboration Process */}
      <section className="bg-[#0B0B0B] py-20 text-[#F4F1EC] sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Institutional Collaboration Process"
            title="Five clear steps from first call to deployed student builds."
            highlightWords={['five', 'deployed']}
            theme="dark"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {INSTITUTIONAL_PROCESS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.06}
                className="flex flex-col justify-between border border-white/15 bg-[#141211] p-5"
              >
                <div>
                  <span className="font-mono-label text-[11px] text-[#B52F32]">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#B8B5B0]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Enquiry Form Section */}
      <section id="enquire" className="bg-[#F4F1EC] py-20 text-[#0B0B0B] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono-label flex items-center gap-2 text-xs text-[#B52F32]">
                <span>✦</span>
                <span>Institutional Enquiry</span>
              </p>
              <h2 className="font-display mt-4 text-3xl font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-5xl">
                Bring a VINURA Workshop to Your Institution.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#4A4742] sm:text-base">
                Share your institution details, student strength, and preferred schedule. Once
                validated, send your structured enquiry directly to our team via WhatsApp or Email.
              </p>

              <div className="mt-8 space-y-4 border-t border-black/15 pt-6 text-sm">
                <div>
                  <p className="font-mono-label text-[10px] text-[#5D5A56]">Direct Phone / WhatsApp</p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-1 inline-block font-semibold text-[#0B0B0B] hover:text-[#B52F32]"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="font-mono-label text-[10px] text-[#5D5A56]">Email</p>
                  <a
                    href={SITE_INFO.emailHref}
                    className="mt-1 inline-block font-semibold text-[#0B0B0B] hover:text-[#B52F32]"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="border border-black/15 bg-white p-6 sm:p-9 lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
