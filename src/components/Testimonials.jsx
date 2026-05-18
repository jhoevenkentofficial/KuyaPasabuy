import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Digital Nomad from USA',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    quote: 'Being a remote worker in Pacifico means I don\'t want to lose hours going to town for food. Kuya Pasabuy is a literal lifesaver! Coffee arrives hot and fresh.',
    stars: 5,
  },
  {
    name: 'Marko Silva',
    role: 'Pro Surfer from Brazil',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    quote: 'After a 4-hour morning session in the waves, I just want a massive breakfast bowl. I WhatsApp my order, and Kuya delivers it right to the beach. Incredible!',
    stars: 5,
  },
  {
    name: 'Maria Santos',
    role: 'Local Homestay Owner',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    quote: 'We recommend Kuya Pasabuy to all our tourists and guests staying in Northern Siargao villas. Reliable, incredibly friendly, and very honest pricing.',
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-tropical-50 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-accent/5 blur-[80px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight font-heading">
            Loved by Locals & Travelers
          </h2>
          <p className="text-gray-600">
            Hear from the digital nomads, surfers, and homestay owners who rely on Kuya Pasabuy daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass bg-white/95 border-gray-100 p-8 rounded-3xl shadow-soft hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4 text-amber-500">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-gray-600 leading-relaxed text-sm mb-8 italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-gray-100 pt-6 mt-auto">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow"
                />
                <div>
                  <h4 className="font-heading font-bold text-gray-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{t.role}</p>
                </div>
                <Quote className="text-gray-200 ml-auto flex-shrink-0" size={32} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
