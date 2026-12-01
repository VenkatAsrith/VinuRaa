import { motion, useReducedMotion } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectPosition?: string;
  cropBottomWatermark?: boolean;
  scaleClass?: string;
  eager?: boolean;
  delay?: number;
  caption?: string;
  tag?: string;
}

export function ImageReveal({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/10]',
  objectPosition = '50% 35%',
  cropBottomWatermark = false,
  scaleClass = '',
  eager = false,
  delay = 0,
  caption,
  tag,
}: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  const imgTransformClass = cropBottomWatermark
    ? 'scale-[1.46] origin-top group-hover:scale-[1.5]'
    : scaleClass || 'group-hover:scale-[1.035]';

  return (
    <figure className={`group relative overflow-hidden bg-[#141211] ${className}`}>
      <motion.div
        className={`relative w-full overflow-hidden ${aspectClass}`}
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.5 }
        }
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{
          duration: 0.78,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          style={{ objectPosition }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${imgTransformClass}`}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-45" />

        {tag && (
          <span className="font-mono-label absolute left-3.5 top-3.5 border border-white/20 bg-[#0B0B0B]/85 px-2.5 py-1 text-[10px] text-[#F4F1EC] backdrop-blur-sm">
            {tag}
          </span>
        )}
      </motion.div>

      {caption && (
        <figcaption className="border-t border-current/15 px-3.5 py-2.5 text-xs leading-relaxed opacity-85">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
