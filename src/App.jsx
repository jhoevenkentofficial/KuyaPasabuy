import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import AreasCovered from './components/AreasCovered';
import HowItWorks from './components/HowItWorks';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-primary/20 selection:text-primary">
      {/* Sticky Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Services />
        <AreasCovered />
        <HowItWorks />
        <WhyChooseUs />
        <Testimonials />
        <ContactCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Button (WhatsApp Quick Connect) */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/639167606652"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/30 transition-shadow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}

export default App;
