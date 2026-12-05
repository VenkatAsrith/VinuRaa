import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  Users,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { KEY_DOCUMENTS } from '../data/documents';

export function KeyDocumentsSection() {
  const featuredPdf = KEY_DOCUMENTS.find((d) => d.isFeaturedPdf) ?? KEY_DOCUMENTS[0];
  const [expandedId, setExpandedId] = useState<string>(KEY_DOCUMENTS[0].id);

  return (
    <section
      id="documents"
      className="border-t border-black/15 bg-[#F4F1EC] py-16 text-[#0B0B0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Key Documents &amp; Workshop Reports"
          title="Official proceedings and documented sessions."
          highlightWords={['documented']}
          description="Structured workshop reports recording session schedules, tools introduced, institutional coordination, and photographic documentation."
          theme="light"
        />

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: Featured PDF Proceedings Spotlight */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-24">
              <div className="border-t-4 border-[#B52F32] bg-[#0B0B0B] p-6 text-[#F4F1EC] sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-label text-[11px] text-[#B52F32]">
                    Featured Proceedings
                  </span>
                  <span className="font-mono-label border border-white/20 px-2.5 py-1 text-[10px] text-[#F4F1EC]">
                    {featuredPdf.fileSizeLabel}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {featuredPdf.title}
                </h3>
                <p className="mt-2 text-xs text-[#B8B5B0]">{featuredPdf.subtitle}</p>

                <p className="mt-4 text-sm leading-relaxed text-[#D8D4CD]">
                  {featuredPdf.summary}
                </p>

                {featuredPdf.institutionalNote && (
                  <p className="mt-4 border-l-2 border-[#B52F32] pl-3 text-xs leading-relaxed text-[#B8B5B0]">
                    {featuredPdf.institutionalNote}
                  </p>
                )}

                <dl className="mt-6 divide-y divide-white/12 border-y border-white/12 text-xs">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="font-mono-label flex items-center gap-1.5 text-[10px] text-[#B8B5B0]">
                      <Calendar className="h-3.5 w-3.5 text-[#B52F32]" aria-hidden="true" />
                      <span>Date</span>
                    </dt>
                    <dd className="text-right font-medium text-[#F4F1EC]">{featuredPdf.date}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="font-mono-label flex items-center gap-1.5 text-[10px] text-[#B8B5B0]">
                      <MapPin className="h-3.5 w-3.5 text-[#B52F32]" aria-hidden="true" />
                      <span>Location</span>
                    </dt>
                    <dd className="text-right font-medium text-[#F4F1EC]">{featuredPdf.location}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="font-mono-label flex items-center gap-1.5 text-[10px] text-[#B8B5B0]">
                      <Users className="h-3.5 w-3.5 text-[#B52F32]" aria-hidden="true" />
                      <span>Cohort</span>
                    </dt>
                    <dd className="text-right font-medium text-[#F4F1EC]">{featuredPdf.audience}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a
                    href={featuredPdf.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-label inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B52F32] px-5 py-3.5 text-xs font-medium text-[#F4F1EC] transition-colors hover:bg-[#D04245]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open PDF Report</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={featuredPdf.fileUrl}
                    download={featuredPdf.fileName}
                    className="font-mono-label inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/25 px-5 py-3.5 text-xs text-[#F4F1EC] transition-colors hover:border-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF ({featuredPdf.fileSizeLabel})</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Chronological Archive of All 4 Documented Reports */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-black/15 pb-3">
              <span className="font-mono-label text-[11px] text-[#5D5A56]">
                Workshop Report Archive
              </span>
              <span className="font-mono-label text-[11px] text-[#B52F32]">
                04 Verified Reports
              </span>
            </div>

            {KEY_DOCUMENTS.map((doc, idx) => {
              const isExpanded = expandedId === doc.id;
              return (
                <Reveal
                  key={doc.id}
                  delay={idx * 0.05}
                  className={`border transition-colors ${
                    isExpanded
                      ? 'border-[#0B0B0B] bg-white'
                      : 'border-black/15 bg-[#EAE4DA]/55 hover:border-black/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(doc.id)}
                    aria-expanded={isExpanded}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-medium text-[#B52F32]">
                          {doc.index}
                        </span>
                        <span className="font-mono-label border border-black/15 bg-[#F4F1EC] px-2 py-0.5 text-[10px] text-[#0B0B0B]">
                          {doc.date}
                        </span>
                        <span className="font-mono-label text-[10px] text-[#5D5A56]">
                          {doc.fileSizeLabel}
                        </span>
                      </div>
                      <h4 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#0B0B0B] sm:text-2xl">
                        {doc.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#5D5A56]">{doc.subtitle}</p>
                    </div>

                    <FileText
                      className={`mt-1 h-5 w-5 shrink-0 ${
                        isExpanded ? 'text-[#B52F32]' : 'text-[#5D5A56]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div className="border-t border-black/10 px-5 pb-6 pt-4 sm:px-6">
                      <p className="text-sm leading-relaxed text-[#3F3C38]">{doc.summary}</p>

                      <div className="mt-4 grid gap-3 border-y border-black/10 py-3.5 text-xs sm:grid-cols-2">
                        <div>
                          <span className="font-mono-label block text-[10px] text-[#5D5A56]">
                            Venue &amp; Schedule
                          </span>
                          <span className="mt-1 block font-medium text-[#0B0B0B]">
                            {doc.location} • {doc.durationOrSchedule}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono-label block text-[10px] text-[#5D5A56]">
                            Facilitators &amp; Audience
                          </span>
                          <span className="mt-1 block font-medium text-[#0B0B0B]">
                            {doc.facilitators} ({doc.audience})
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2 text-xs text-[#3F3C38]">
                        {doc.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="font-mono text-[#B52F32]">✦</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-3">
                        {doc.fileType === 'PDF' && (
                          <a
                            href={doc.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono-label inline-flex min-h-[42px] items-center gap-2 bg-[#0B0B0B] px-4 py-2.5 text-[11px] text-[#F4F1EC] transition-colors hover:bg-[#B52F32]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View PDF</span>
                          </a>
                        )}
                        <a
                          href={doc.fileUrl}
                          download={doc.fileName}
                          className="font-mono-label inline-flex min-h-[42px] items-center gap-2 border border-black/25 bg-[#F4F1EC] px-4 py-2.5 text-[11px] text-[#0B0B0B] transition-colors hover:border-[#B52F32] hover:bg-[#B52F32] hover:text-[#F4F1EC]"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download {doc.fileType}</span>
                        </a>
                      </div>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
