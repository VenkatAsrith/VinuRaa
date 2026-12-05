import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Hero } from '../sections/Hero';
import { WhatWeDo } from '../sections/WhatWeDo';
import { FeaturedWorkshop } from '../sections/FeaturedWorkshop';
import { WorkshopGallery } from '../sections/WorkshopGallery';
import { LearningProcess } from '../sections/LearningProcess';
import { TutoringSection } from '../sections/TutoringSection';
import { StudentOutcomes } from '../sections/StudentOutcomes';
import { TeamSection } from '../sections/TeamSection';
import { KeyDocumentsSection } from '../sections/KeyDocumentsSection';
import { FinalCTA } from '../sections/FinalCTA';
import { ContactSection } from '../sections/ContactSection';

export function Home() {
  useDocumentMeta({
    title: 'VINURA — Practical Technology Education, Workshops & AI Bootcamps',
    description:
      'Learn by Building. Grow by Creating. VINURA conducts practical workshops, AI-powered web development bootcamps, and guided student mentorship.',
    canonicalPath: '/',
  });

  return (
    <>
      <Hero />
      <WhatWeDo />
      <FeaturedWorkshop />
      <WorkshopGallery />
      <LearningProcess />
      <TutoringSection />
      <StudentOutcomes />
      <TeamSection />
      <KeyDocumentsSection />
      <FinalCTA />
      <ContactSection />
    </>
  );
}
