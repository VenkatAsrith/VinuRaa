import { AnimatedText } from './AnimatedText';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  highlightWords?: string[];
  theme?: 'light' | 'dark' | 'crimson';
  align?: 'left' | 'split';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  highlightWords = [],
  theme = 'dark',
  align = 'split',
}: SectionHeadingProps) {
  const eyebrowColor =
    theme === 'light'
      ? 'text-[#5D5A56]'
      : theme === 'crimson'
        ? 'text-[#3D0D0F]'
        : 'text-[#B8B5B0]';

  const descColor =
    theme === 'light'
      ? 'text-[#5D5A56]'
      : theme === 'crimson'
        ? 'text-[#1F0708]'
        : 'text-[#B8B5B0]';

  const highlightClass =
    theme === 'crimson' ? 'text-[#F4F1EC]' : 'text-[#B52F32]';

  return (
    <div
      className={
        align === 'split'
          ? 'grid gap-6 lg:grid-cols-12 lg:items-end'
          : 'max-w-3xl space-y-5'
      }
    >
      <div className={align === 'split' ? 'lg:col-span-8' : ''}>
        <Reveal>
          <p className={`font-mono-label mb-4 flex items-center gap-2 text-xs ${eyebrowColor}`}>
            <span className={theme === 'crimson' ? 'text-[#F4F1EC]' : 'text-[#B52F32]'}>✦</span>
            <span>{eyebrow}</span>
          </p>
        </Reveal>
        <AnimatedText
          as="h2"
          text={title}
          highlightWords={highlightWords}
          highlightClassName={highlightClass}
          className="font-display text-3xl font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
        />
      </div>

      {description && (
        <Reveal delay={0.12} className={align === 'split' ? 'lg:col-span-4' : ''}>
          <p className={`text-sm leading-relaxed sm:text-base ${descColor}`}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
