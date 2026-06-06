import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import ContactForm from '@/components/ContactForm'; // Import karein
import Footer from '@/components/Footer';
import StarBackground from '@/components/StarBackground';

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-white selection:text-black relative">
      <StarBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Projects />
        <About />
        <ContactForm /> {/* Yahan add karein */}
        <Footer />
      </div>
    </main>
  );
}
