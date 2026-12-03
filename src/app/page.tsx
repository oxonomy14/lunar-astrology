import Hero from '@/components/Hero/Hero';
import Services from '@/components/Services/Services';
import About from '@/components/About/About';
import Testimonials from '@/components/Testimonials/Testimonials';
import Process from '@/components/Process/Process';
import Pricing from '@/components/Pricing/Pricing';
import FAQ from '@/components/FAQ/FAQ';
import Contacts from '@/components/Contacts/Contacts';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Process />
      <Pricing />
      <FAQ />
      <Contacts />
    </main>
  );
}
