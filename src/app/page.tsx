import { HeroAndStats } from '@/components/home/HeroAndStats';
import { WelcomeAndApproach } from '@/components/home/WelcomeAndApproach';
import { FoundersAndServices } from '@/components/home/FoundersAndServices';
import { HorizontalScrollShowcase } from '@/components/motion/HorizontalScrollShowcase';
import { CarouselsAndEmergency } from '@/components/home/CarouselsAndEmergency';

export default function HomePage() {
  return (
    <>
      <HeroAndStats />
      <WelcomeAndApproach />
      <FoundersAndServices />
      <HorizontalScrollShowcase />
      <CarouselsAndEmergency />
    </>
  );
}
