'use client';

import HeroSection from '@/components/home/HeroSection';
import InventorySection from '@/components/home/InventorySection';
import ServicesSection from '@/components/home/ServicesSection';
import ExperienceSection from '@/components/home/ExperienceSection';
import ContactSection from '@/components/home/ContactSection';

export default function HomePage() {
  return (
    <main className="space-y-20">
      <HeroSection />
      <InventorySection />
      <ServicesSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
