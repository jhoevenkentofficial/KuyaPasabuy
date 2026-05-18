import { motion } from 'framer-motion';
import { ShoppingBag, Coffee, MapPin, ArrowRight, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}>
      {/* Dynamic gradient overlay: Pure white on the left for maximum readability, transparent on the right to fully showcase the food background */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/98 via-white/90 to-white/20 lg:to-transparent z-0 pointer-events-none" />

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-1 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-accent-light/10 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary-light/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 pt-10 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 max-w-xl"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-gray-900 font-heading">
              Fast & Reliable <br />
              <span className="text-gradient">Food Delivery</span> <br />
              Around North Siargao
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Craving local flavors or your favorite café coffee? We bring it straight to your doorstep, hassle-free and always on time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+639167606652"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transform hover:-translate-y-1"
              >
                Order Now
                <ArrowRight size={20} />
              </a>
              <a
                href="https://wa.me/639167606652"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-medium text-lg transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1"
              >
                <MessageCircle size={20} className="text-green-500" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Content - Visual Collage */}
        <div className="w-full lg:w-1/2 relative h-[520px] md:h-[620px] flex items-center justify-center mt-10 lg:mt-0 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-md h-full flex items-center justify-center"
          >
            {/* Background Circle Element */}
            <div className="absolute w-[350px] h-[350px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

            {/* Main Image: Rider */}
            <div className="absolute w-[250px] h-[312px] rounded-3xl overflow-hidden shadow-2xl z-10 border-4 border-white rotate-[-4deg] transform hover:rotate-0 transition-transform duration-500 bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                alt="Delivery Rider" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
            </div>

            {/* Food Image Collage 1: Smoothie Bowl */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [2, 0, 2] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-12 right-0 w-[140px] h-[140px] rounded-2xl overflow-hidden shadow-xl z-20 border-4 border-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Smoothie Bowl" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Food Image Collage 2: Tropical Burger */}
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [-2, 0, -2] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-16 left-0 w-[150px] h-[150px] rounded-2xl overflow-hidden shadow-xl z-20 border-4 border-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                alt="Tropical Burger" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Card 1: Delivery Status */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.2 }}
              className="absolute -left-12 top-24 glass p-4 rounded-2xl z-30 w-44 md:w-48 shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="bg-green-100 p-1.5 rounded-full text-green-600 flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-medium">Delivering to</p>
                  <p className="text-xs font-bold text-gray-800">Pacifico Surf Break</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                <div className="bg-green-500 h-1 rounded-full w-3/4"></div>
              </div>
            </motion.div>

            {/* Floating Card 2: Cafe Order */}
            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.2 }}
              className="absolute -right-8 bottom-32 glass p-4 rounded-2xl z-30 w-44 md:w-48 shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="bg-orange-100 p-1.5 rounded-xl text-orange-500 flex-shrink-0">
                  <Coffee size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Iced Latte</p>
                  <p className="text-[10px] text-gray-500 font-medium">Shaka Cafe</p>
                </div>
              </div>
              <div className="mt-2 flex justify-between items-center border-t border-gray-100 pt-1.5">
                <span className="text-[10px] font-semibold text-primary">On the way!</span>
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded font-medium text-gray-600">₱180</span>
              </div>
            </motion.div>
            
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
