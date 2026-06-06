import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';
import StarBackground from '@/components/StarBackground';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black selection:bg-white selection:text-black relative">
      <StarBackground />
      <div className="relative z-10">
        <Navbar />
        {/* isFullPage prop add kiya hai taake saare projects grid layout mein dikhein */}
        <Projects isFullPage={true} />
        <Footer />
      </div>
    </main>
  );
}
