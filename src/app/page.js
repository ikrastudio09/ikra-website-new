import HeroContent from '@/Components/HeroSec';
import AboutSection from '@/Components/About';
import FeaturedWork from '@/Components/Webwork';
import ServicesMasonry from '@/Components/Service';
import LogoSection from '@/Components/Logo';
import ClientsSection from '@/Components/Clients';
import ProductsSection from '@/Components/Products'; 
import TestimonialsSection from '@/Components/Testimonial';
import ContactSection from '@/Components/Contact';
export default function Home() {
  return (
    <main>
      <HeroContent/>
      <AboutSection />
      <FeaturedWork/>
      <ServicesMasonry/>
      <LogoSection/>
      <ClientsSection/>
      <ProductsSection/>
      <TestimonialsSection/>
      <ContactSection/>
    </main>
  );
}