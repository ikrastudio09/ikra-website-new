import HeroContent from '@/Components/HeroSec';
import AboutSection from '@/Components/About';
import FeaturedWork from '@/Components/Webwork';
import ServicesMasonry from '@/Components/Service';
import LogoSection from '@/Components/Logo';
import ClientsSection from '@/Components/Clients';
import ProductsSection from '@/Components/Products'; 
import TestimonialsSection from '@/Components/Testimonial';
import ContactSection from '@/Components/Contact';
import Footer from '@/Components/Footer';
import Navbar from '@/Components/Navbar';
export default function Home() {
  return (
    <main>
      <Navbar/> 
      <HeroContent/>
      <AboutSection />
      <FeaturedWork/>
      <ServicesMasonry/>
      <LogoSection/>
      <ClientsSection/>
      <ProductsSection/>
      <TestimonialsSection/>
      <ContactSection/>
      <Footer/>
    </main>
  );
}