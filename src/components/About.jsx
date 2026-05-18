import { motion } from 'framer-motion';
import { ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

const stats = [
  {
    icon: <Zap className="text-amber-500" size={24} />,
    title: 'Fast Delivery',
    desc: 'Average under 35 mins delivery directly to your villa or beach spot.',
  },
  {
    icon: <ShieldCheck className="text-primary" size={24} />,
    title: 'Local Service',
    desc: 'Deep knowledge of North Siargao streets, resorts, and hidden gems.',
  },
  {
    icon: <HeartHandshake className="text-red-500" size={24} />,
    title: 'Convenient',
    desc: 'Order from any store or restaurant, no complex apps required.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left: Images Layout */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-square"
              >
                <img 
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Delicious Local Pizza" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[3/4]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Siargao Beach Lifestyle" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
            
            <div className="space-y-4 pt-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[3/4]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                  alt="Iced Matcha Latte Siargao" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-square bg-primary flex items-center justify-center p-6 text-white text-center"
              >
                <div>
                  <p className="text-4xl md:text-5xl font-extrabold font-heading mb-1">100%</p>
                  <p className="text-sm font-semibold tracking-wide uppercase opacity-90">Local Island Service</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
                About Kuya Pasabuy
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight">
                Bringing Siargao’s Best Straight to Your Doorstep
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Founded with a mission to bridge the gap between North Siargao’s unique food culture and your convenience. We specialize in swift, friendly deliveries across the northern coastline so you can focus on the waves, the coffee, and the island life.
              </p>

              {/* Stats/Highlight Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((item, idx) => (
                  <div key={idx} className="bg-tropical-50 p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                    <div className="mb-4">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
