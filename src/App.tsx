import { motion } from 'motion/react';
import { Share2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Marquee from './components/Marquee';
import Skills from './components/Skills';
import Tools from './components/Tools';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Education from './components/Education';
import ResumeSection from './components/ResumeSection';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import BackToTop from './components/BackToTop';
import ScrollProgress from './components/ScrollProgress';
import { ToastProvider, useToast } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';

function AppContent() {
  const { showToast } = useToast();

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: 'Raphael Adamu | AI Content Creator & Digital Creative Specialist',
          text: 'Check out Raphael Adamu’s professional portfolio!',
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-black dark:text-white selection:bg-[#27CCE0] selection:text-black transition-colors duration-300">
      <ScrollProgress />
      <SocialBar />

      {/* Mobile Share FAB */}
      <motion.button
        type="button"
        onClick={handleShare}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Share portfolio"
        className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-[#27CCE0] text-black rounded-full shadow-lg flex xl:hidden items-center justify-center hover:bg-white dark:hover:bg-zinc-800 dark:hover:text-white transition-colors cursor-pointer"
      >
        <Share2 className="w-5 h-5" />
      </motion.button>

      <BackToTop />
      <Header />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Skills />
        <Tools />
        <Portfolio />
        <Experience />
        <Education />
        <ResumeSection />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  );
}
