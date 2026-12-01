import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import { ABOUT_COPY, TEAM_MEMBERS } from '../data/team';

export function TeamSection() {
  return (
    <section
      id="about"
      className="bg-[#0B0B0B] py-16 text-[#F4F1EC] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow={ABOUT_COPY.eyebrow}
          title={ABOUT_COPY.heading}
          highlightWords={['exciting']}
          description={ABOUT_COPY.description}
          theme="dark"
        />

        {/* Authentic Team & Co-Teaching Photograph */}
        <div className="mt-12 sm:mt-14">
          <ImageReveal
            src={ABOUT_COPY.teamPhoto.src}
            alt={ABOUT_COPY.teamPhoto.alt}
            aspectClass="aspect-[16/9]"
            objectPosition={ABOUT_COPY.teamPhoto.objectPosition}
            cropBottomWatermark
            tag="Konam Venkat Asrith & Pendela Sunny • Workshop Session"
            className="border border-white/15"
          />
        </div>

        {/* Team Member Profiles */}
        <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-8 md:grid-cols-2">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal
              key={member.id}
              delay={idx * 0.1}
              className="grid gap-6 border border-white/15 bg-[#141211] p-5 sm:grid-cols-12 sm:items-center sm:p-6"
            >
              <div className="overflow-hidden border border-white/15 bg-[#0B0B0B] sm:col-span-5">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={member.image.src}
                    alt={member.image.alt}
                    loading="lazy"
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
                <p className="mt-3 text-sm leading-relaxed text-[#B8B5B0]">
                  {member.bio}
                </p>

                <div className="mt-5 border-t border-white/12 pt-4">
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-label inline-flex min-h-[36px] items-center gap-2 text-xs text-[#F4F1EC] transition-colors hover:text-[#B52F32]"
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

        <Reveal className="mt-10 flex justify-end">
          <Link
            to="/about"
            className="font-mono-label inline-flex items-center gap-2 text-xs text-[#F4F1EC] transition-colors hover:text-[#B52F32]"
          >
            <span>Read More About VINURA</span>
            <ArrowUpRight className="h-4 w-4 text-[#B52F32]" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
