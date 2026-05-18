import { motion } from 'framer-motion';
import { Utensils, Coffee, ShoppingBag, CalendarRange } from 'lucide-react';

const services = [
  {
    icon: <Utensils size={32} className="text-primary" />,
    title: 'Food Delivery',
    description: 'Hot meals and restaurant orders delivered direct to your location in North Siargao. Surf hard, eat well.',
    bg: 'bg-primary/5',
    border: 'hover:border-primary/30',
  },
  {
    icon: <Coffee size={32} className="text-accent" />,
    title: 'Café & Coffee Delivery',
    description: 'Craving an iced latte or healthy smoothie bowl? Get your favorite island café fixes delivered fresh and cold.',
    bg: 'bg-accent/5',
    border: 'hover:border-accent/30',
  },
  {
    icon: <ShoppingBag size={32} className="text-emerald-500" />,
    title: 'Pasabuy / Advance Orders',
    description: 'Need grocery shopping, pharmacy runs, or specific convenience items? We purchase and bring it directly to you.',
    bg: 'bg-emerald-500/5',
    border: 'hover:border-emerald-500/30',
  },
  {
    icon: <CalendarRange size={32} className="text-amber-500" />,
    title: 'GL Day-Ahead Orders',
    description: 'Want specialized items or food from General Luna? Schedule day-ahead orders and we will run the trip for you.',
    bg: 'bg-amber-500/5',
    border: 'hover:border-amber-500/30',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-tropical-50 relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight font-heading">
            Island Services Tailored for You
          </h2>
          <p className="text-gray-600">
            From quick café runs to day-ahead bulk trips from General Luna, we cover all your purchasing and delivery needs in North Siargao.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass bg-white/80 p-8 rounded-3xl border border-gray-100 flex flex-col justify-between h-full transition-all duration-300 shadow-soft ${service.border}`}
            >
              <div>
                <div className={`w-16 h-16 rounded-2xl ${service.bg} flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm mb-6">{service.description}</p>
              </div>
              
              <a
                href="https://wa.me/639167606652"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:text-primary-dark font-semibold text-sm flex items-center gap-1 group mt-auto"
              >
                Inquire Now
                <span className="group-hover:translate-x-1 transition-transform inline-block">➔</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
