import { motion } from 'motion/react';
import { Share2 } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SocialBar from './components/SocialBar';
import BackToTop from './components/BackToTop';
import { ToastProvider, useToast } from './context/ToastContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import ScrollProgress from './components/ScrollProgress';

function AppContent() {
  const { showToast } = useToast();
  const { theme } = useTheme();
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Raphael Adamu | Designer & AI Content Creator',
        text: 'Check out Raphael Adamu\'s professional portfolio!',
        url: window.location.href,
      }).catch(console.error);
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
        onClick={handleShare}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-[#27CCE0] text-black rounded-full shadow-lg flex xl:hidden items-center justify-center hover:bg-white dark:hover:bg-zinc-800 transition-colors"
      >
        <Share2 className="w-5 h-5" />
      </motion.button>

      <BackToTop />
      <Header />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Services />
        <Portfolio />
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
