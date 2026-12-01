import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  immediate?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: {
      staggerChildren: 0.032,
      delayChildren: delay,
    },
  }),
};

const wordVariants: Variants = {
  hidden: {
    y: '105%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export function AnimatedText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
  highlightWords = [],
  highlightClassName = 'text-[#B52F32]',
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const MotionTag = motion[as];

  if (prefersReducedMotion) {
    const PlainTag = as;
    return (
      <PlainTag className={className}>
        {words.map((word, index) => {
          const clean = word.replace(/[.,!?—]/g, '').toLowerCase();
          const isHighlighted = highlightWords.some((target) => target.toLowerCase() === clean);
          return (
            <span key={`${word}-${index}`} className={isHighlighted ? highlightClassName : undefined}>
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </PlainTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      custom={delay}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={!immediate ? 'visible' : undefined}
      viewport={!immediate ? { once: true, amount: 0.05 } : undefined}
    >
      {words.map((word, index) => {
        const clean = word.replace(/[.,!?—]/g, '').toLowerCase();
        const isHighlighted = highlightWords.some((target) => target.toLowerCase() === clean);

        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top">
            <motion.span
              variants={wordVariants}
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </MotionTag>
  );
}
