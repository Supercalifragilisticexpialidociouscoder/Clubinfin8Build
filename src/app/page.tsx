import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import StatsSection from '@/components/home/StatsSection';
import FeaturedClubs from '@/components/home/FeaturedClubs';
import FeaturedEvents from '@/components/home/FeaturedEvents';
import AchievementsPreview from '@/components/home/AchievementsPreview';
import GalleryPreview from '@/components/home/GalleryPreview';
import AnnouncementsPreview from '@/components/home/AnnouncementsPreview';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <FeaturedClubs />
      <FeaturedEvents />
      <AchievementsPreview />
      <GalleryPreview />
      <AnnouncementsPreview />
      <CTASection />
    </>
  );
}
