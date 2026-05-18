import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, AlertCircle } from 'lucide-react';

const locations = [
  {
    name: 'Pacifico',
    distance: 'North Coast Base',
    time: '5 - 15 mins delivery',
    status: 'High Availability',
    color: 'bg-primary/10 text-primary',
    pulse: 'bg-primary',
  },
  {
    name: 'Burgos',
    distance: '7.5 km from Pacifico',
    time: '15 - 25 mins delivery',
    status: 'Active Coverage',
    color: 'bg-accent/10 text-accent',
    pulse: 'bg-accent',
  },
  {
    name: 'San Isidro',
    distance: '4.2 km from Pacifico',
    time: '10 - 20 mins delivery',
    status: 'Active Coverage',
    color: 'bg-emerald-500/10 text-emerald-600',
    pulse: 'bg-emerald-500',
  },
  {
    name: 'Alegria & Santa Monica',
    distance: 'Up to 15 km from Pacifico',
    time: '30 - 45 mins delivery',
    status: 'Scheduled / On Call',
    color: 'bg-amber-500/10 text-amber-600',
    pulse: 'bg-amber-500',
  },
  {
    name: 'General Luna',
    distance: 'Day-Ahead / Scheduled Run',
    time: 'Pre-order standard delivery',
    status: 'Day-Ahead Available',
    color: 'bg-rose-500/10 text-rose-600',
    pulse: 'bg-rose-500',
  },
  {
    name: 'Del Carmen',
    distance: 'Northwest Coast Area',
    time: '20 - 35 mins delivery',
    status: 'Active Coverage',
    color: 'bg-emerald-500/10 text-emerald-600',
    pulse: 'bg-emerald-500',
  },
  {
    name: 'Pilar',
    distance: 'Central Coast Region',
    time: '15 - 25 mins delivery',
    status: 'Active Coverage',
    color: 'bg-accent/10 text-accent',
    pulse: 'bg-accent',
  },
];

const AreasCovered = () => {
  return (
    <section id="areas" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Island Shapes */}
      <div className="absolute top-1/2 right-[-5%] w-[450px] h-[450px] rounded-full bg-accent-light/10 blur-[100px]" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Content */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
                Service Coverage
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900 leading-tight font-heading">
                Serving North Siargao Coastal Spots
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether you're chilling at a surf villa in Pacifico, relaxing at Alegria Beach, or working from Burgos, we deliver right to you. Our route network is optimized for fast and fresh food preservation along the northern coast.
              </p>

              <div className="space-y-4">
                {locations.map((loc, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-tropical-50 p-4 rounded-2xl border border-gray-100 hover:shadow-sm transition-shadow">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading font-bold text-gray-900">{loc.name}</h3>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${loc.color}`}>
                          {loc.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{loc.distance} • {loc.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-2 text-xs text-gray-500 bg-gray-50 p-4 rounded-xl border border-gray-200">
                <AlertCircle size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <p>Deliveries beyond our standard routes or General Luna long-distance pickups depend on rider availability. WhatsApp us to check instantly.</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Map/Route Art Component */}
          <div className="w-full lg:w-7/12 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-lg glass bg-white border-gray-100 rounded-3xl p-4 shadow-2xl overflow-hidden aspect-[4/3] flex flex-col justify-between"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125774.52315711822!2d126.04389655158315!3d9.896105973071762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3304043652d9e9b3%3A0xd4c56a60c9a11b84!2sSiargao%20Island!5e0!3m2!1sen!2sph!4v1779115570651!5m2!1sen!2sph" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Siargao Island Google Map"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AreasCovered;
