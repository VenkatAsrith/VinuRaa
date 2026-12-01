import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedText } from '../components/AnimatedText';
import { Reveal } from '../components/Reveal';

export function FinalCTA() {
  return (
    <section className="bg-[#B52F32] py-20 text-[#0B0B0B] sm:py-28">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-mono-label text-xs text-[#3A0C0E]">
            ✦ Bring VINURA To Your Campus Or Cohort
          </p>
        </Reveal>

        <AnimatedText
          as="h2"
          text="Have an idea for your next learning experience?"
          highlightWords={['learning', 'experience']}
          highlightClassName="text-[#F4F1EC]"
          className="font-display mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-6xl lg:text-7xl"
        />

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#220708] sm:text-lg">
            Let&apos;s bring practical technology learning to your students, institution or learning
            community.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              to="/workshops#enquire"
              className="font-mono-label inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#0B0B0B] px-7 py-4 text-xs font-medium text-[#F4F1EC] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#F4F1EC] hover:text-[#0B0B0B] sm:w-auto"
            >
              <span>Organise a Workshop</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              to="/contact"
              className="font-mono-label inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#0B0B0B] px-7 py-4 text-xs font-medium text-[#0B0B0B] transition-colors duration-200 hover:bg-[#0B0B0B] hover:text-[#F4F1EC] sm:w-auto"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
