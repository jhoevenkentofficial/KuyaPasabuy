import { motion } from 'framer-motion';
import { MessageSquare, MessageCircle, Phone, Facebook, Sparkles } from 'lucide-react';

const ContactCTA = () => {
  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] rounded-full bg-accent-light/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-5xl">
        <div className="glass bg-gradient-to-br from-primary to-accent text-white rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
          {/* Subtle graphic element inside CTA box */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            
            {/* Left Content */}
            <div>
              <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-white/20 text-white font-semibold text-xs mb-6 backdrop-blur-sm border border-white/10 uppercase tracking-wider">
                <Sparkles size={12} /> Direct Booking
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-[1.1] mb-6 font-heading text-white">
                Ready to Order? Message Us Now!
              </h2>
              <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed">
                Skip the complicated apps. Send us a simple list of what you need, and a friendly Kuya rider will be on their way.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">✓</div>
                  <span className="text-white/90 text-sm font-medium">Average reply time under 2 minutes</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">✓</div>
                  <span className="text-white/90 text-sm font-medium">Safe transit packaging for hot & cold items</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Contact Buttons */}
            <div className="flex flex-col gap-4">
              {/* WhatsApp Button */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/639167606652"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-white text-gray-900 p-5 rounded-2xl shadow-lg border border-white/10 hover:shadow-xl transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-500">
                    <MessageCircle size={26} />
                  </div>
                  <div className="text-left">
                    <p className="font-heading font-bold text-gray-900 text-base">WhatsApp Chat</p>
                    <p className="text-xs text-gray-500 font-medium">0916 760 6652</p>
                  </div>
                </div>
                <span className="text-primary group-hover:translate-x-1 transition-transform inline-block font-semibold">➔</span>
              </motion.a>

              {/* SMS/Call Button */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="tel:09167606652"
                className="flex items-center justify-between bg-white/10 text-white p-5 rounded-2xl border border-white/20 hover:bg-white/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white">
                    <Phone size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-heading font-bold text-white text-base">Direct SMS / Call</p>
                    <p className="text-xs text-white/60 font-medium">0916 760 6652</p>
                  </div>
                </div>
                <span className="text-white group-hover:translate-x-1 transition-transform inline-block font-semibold">➔</span>
              </motion.a>

              {/* Facebook Button */}
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="https://www.facebook.com/profile.php?id=61580970481055&_rdc=1&_rdr#"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between bg-white/10 text-white p-5 rounded-2xl border border-white/20 hover:bg-white/20 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white">
                    <Facebook size={24} />
                  </div>
                  <div className="text-left">
                    <p className="font-heading font-bold text-white text-base">Facebook Messenger</p>
                    <p className="text-xs text-white/60 font-medium">Kuya Pasabuy</p>
                  </div>
                </div>
                <span className="text-white group-hover:translate-x-1 transition-transform inline-block font-semibold">➔</span>
              </motion.a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
