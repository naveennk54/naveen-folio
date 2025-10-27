import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { Skills } from '@/components/sections/skills';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 overflow-x-hidden">
        <Hero />
        <Services />
        <Projects />
        <Skills />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
