import { motion } from 'framer-motion';
import { Bolt, Shield, ThumbsUp, Heart, CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    icon: <Bolt size={24} className="text-amber-500" />,
    title: 'Ultra-Fast Response',
    description: 'We reply almost instantly to WhatsApp and SMS messages. No waiting around for confirmation.',
  },
  {
    icon: <Shield size={24} className="text-primary" />,
    title: 'Reliable Local Riders',
    description: 'Our experienced riders navigate the island safe, fast, and know exactly how to handle delicate food items.',
  },
  {
    icon: <ThumbsUp size={24} className="text-emerald-500" />,
    title: 'Super Convenient',
    description: 'Send a quick text message or messenger list and we do everything from shopping to villa delivery.',
  },
  {
    icon: <Heart size={24} className="text-red-500" />,
    title: 'Supports Local Businesses',
    description: 'We actively partner with and recommend local cafés, eateries, and restaurants across Siargao.',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-[-10%] w-[350px] h-[350px] rounded-full bg-primary/5 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
                Our Advantages
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight font-heading">
                Why Siargao Chooses Kuya Pasabuy
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We pride ourselves on offering professional delivery standards combined with that relaxed, hospitable island culture. Our riders treat every order with maximum care, ensuring your food arrives exactly how the chef prepared it.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">Friendly & personalized service</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">Transparent, honest local pricing</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">Excellent weatherproofing & insulated boxes</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Reason Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-tropical-50 border border-gray-100 p-6 rounded-3xl shadow-soft hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4">
                  {reason.icon}
                </div>
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
