import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal } from '../components/ImageReveal';
import { Reveal } from '../components/Reveal';
import {
  WORKSHOP_GALLERY,
  type GalleryCategory,
  type WorkshopGalleryItem,
} from '../data/workshops';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Live Sessions',
  'Hands-On & Q&A',
  'Campus & Faculty',
];

export function WorkshopGallery({ showFooterCta = true }: { showFooterCta?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<WorkshopGalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? WORKSHOP_GALLERY
      : WORKSHOP_GALLERY.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, filteredItems]);

  return (
    <section id="gallery" className="bg-[#0B0B0B] py-16 text-[#F4F1EC] sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          eyebrow="Workshop Gallery"
          title="Inside real classrooms, labs and live builds."
          highlightWords={['real']}
          description="Unscripted photographs from VINURA workshops—students asking questions, experimenting on their screens, and publishing work together."
          theme="dark"
        />

        {/* Responsive Category Filter Strip */}
        <div
          className="mt-10 flex flex-wrap gap-2 border-b border-white/12 pb-5"
          role="tablist"
          aria-label="Filter workshop gallery"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`font-mono-label min-h-[40px] cursor-pointer border px-4 py-2 text-[11px] transition-colors ${
                  active
                    ? 'border-[#B52F32] bg-[#B52F32] text-[#F4F1EC]'
                    : 'border-white/20 bg-transparent text-[#B8B5B0] hover:border-white/50 hover:text-[#F4F1EC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial asymmetric gallery */}
        <div className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-12">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className={`relative ${
                selectedCategory === 'All' ? item.layoutClass : 'md:col-span-6'
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B52F32]"
                aria-label={`View larger photo: ${item.caption}`}
              >
                <div className="relative">
                  <ImageReveal
                    src={item.src}
                    alt={item.alt}
                    aspectClass={selectedCategory === 'All' ? item.aspectClass : 'aspect-[16/10]'}
                    objectPosition={item.objectPosition}
                    cropBottomWatermark={item.cropBottomWatermark}
                    tag={item.tag}
                    caption={item.caption}
                    delay={idx * 0.04}
                    className="border border-white/15 bg-[#141211] text-[#B8B5B0]"
                  />
                  <span className="font-mono-label pointer-events-none absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 border border-white/20 bg-[#0B0B0B]/80 px-2.5 py-1 text-[10px] text-[#F4F1EC] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>

        {showFooterCta && (
          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
            <p className="text-sm text-[#B8B5B0]">
              Interested in hosting a hands-on session for your department or polytechnic?
            </p>
            <Link
              to="/workshops"
              className="font-mono-label inline-flex min-h-[44px] items-center gap-2 border border-white/30 px-5 py-3 text-xs text-[#F4F1EC] transition-colors hover:border-[#B52F32] hover:bg-[#B52F32]"
            >
              <span>View Full Workshop Programme</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.caption}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-white/20 bg-[#111111]"
            >
              <div className="flex items-center justify-between border-b border-white/12 px-4 py-3">
                <span className="font-mono-label text-[11px] text-[#B52F32]">
                  {lightboxItem.tag} • {lightboxItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-[#F4F1EC] hover:border-[#B52F32]"
                  aria-label="Close photo preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  style={{ objectPosition: lightboxItem.objectPosition }}
                  className={`h-full w-full object-cover ${
                    lightboxItem.cropBottomWatermark ? 'scale-[1.46] origin-top' : ''
                  }`}
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-white/12 px-4 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-[#F4F1EC]">{lightboxItem.caption}</p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(
                        filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
                      );
                    }}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-[#F4F1EC] hover:border-[#B52F32]"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
                      setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
                    }}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-[#F4F1EC] hover:border-[#B52F32]"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
