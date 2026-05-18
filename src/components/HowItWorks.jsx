import { motion } from 'framer-motion';
import { MessageSquare, ShoppingCart, Bike } from 'lucide-react';

const steps = [
  {
    icon: <MessageSquare size={32} />,
    title: '1. Message Your Order',
    description: 'Send us your list of items, food orders, or café drinks via WhatsApp, SMS, or Facebook messenger.',
    color: 'bg-primary text-white shadow-primary/20',
  },
  {
    icon: <ShoppingCart size={32} />,
    title: '2. We Buy & Confirm',
    description: 'Kuya Pasabuy confirms pricing and immediately purchases your items at local shops or restaurants.',
    color: 'bg-accent text-white shadow-accent/20',
  },
  {
    icon: <Bike size={32} />,
    title: '3. Fast Delivery',
    description: 'Our reliable riders hop on their bikes and bring the fresh order right to your beach villa or resort.',
    color: 'bg-emerald-500 text-white shadow-emerald-500/20',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-tropical-50 relative overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Process Workflow
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight font-heading">
            Simple 3-Step Ordering
          </h2>
          <p className="text-gray-600">
            No complicated apps, no credit card requirements. Just send us a direct message and let us handle the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary/30 via-accent/30 to-emerald-500/30 -translate-y-12 z-0" />
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative z-10 glass bg-white/90 border-gray-100 p-8 rounded-3xl shadow-soft flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${step.color}`}>
                {step.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-4">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
