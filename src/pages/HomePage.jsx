import { useMemo, useState } from 'react';
import {
  ArrowRight, CalendarRange, CheckCircle2, Coffee, HeartHandshake, MapPin,
  MessageCircle, Phone, Search, ShoppingBag, ShieldCheck, Utensils, UtensilsCrossed, Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants, cuisineFilters } from '../data/restaurants';
import { business } from '../data/business';

const services = [
  { icon: Utensils, title: 'Food Delivery', text: 'Hot meals and restaurant orders delivered direct to your location in North Siargao.' },
  { icon: Coffee, title: 'Café & Coffee Delivery', text: 'Iced lattes, smoothie bowls, and your favorite island café fixes delivered fresh.' },
  { icon: ShoppingBag, title: 'Pasabuy / Advance Orders', text: 'Grocery shopping, pharmacy runs, and specific convenience items brought directly to you.' },
  { icon: CalendarRange, title: 'GL Day-Ahead Orders', text: 'Specialized items or food from General Luna through scheduled day-ahead trips.' },
];

const faqs = [
  ['How do I place an order?', 'Call or message Kuya Pasabuy with the restaurant, dishes, quantity, delivery location, and preferred time. Availability and delivery fees are confirmed before purchase.'],
  ['Which areas do you cover?', 'The original coverage includes Pacifico, Burgos, San Isidro, Santa Monica, Alegria, Pilar, Del Carmen, Dapa, and day-ahead routes to General Luna. Confirm availability for your exact location.'],
  ['Can I order from any restaurant?', 'Orders depend on restaurant availability and rider capacity. Send us the restaurant and item details and we will confirm whether we can arrange it.'],
  ['Do I pay through the website?', 'No. This website is a restaurant and food directory. Orders are confirmed and handled directly by phone or message.'],
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => restaurants.filter((item) =>
    `${item.name} ${item.location} ${item.cuisine.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4), [query]);

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div className="grid min-h-[560px] lg:grid-cols-[58%_42%]">
          <div className="relative z-10 flex items-center px-4 py-16 sm:px-6 lg:px-[max(24px,calc((100vw-1240px)/2))]">
            <div className="max-w-[650px] text-white">
              <p className="mb-5 inline-flex rounded-full border border-blue-300/30 bg-blue-500/15 px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-blue-100">
                Local food delivery in Siargao
              </p>
              <h1 className="max-w-[620px] font-heading text-[42px] font-extrabold leading-[1.05] sm:text-5xl lg:text-[64px]">
                Fast & Reliable <span className="text-blue-300">Food Delivery</span> Around North Siargao
              </h1>
              <p className="mt-6 max-w-[560px] text-base leading-8 text-slate-100 sm:text-lg">
                Craving local flavors or your favorite café coffee? We bring it straight to your doorstep, hassle-free and always on time.
              </p>
              <div className="mt-8 max-w-[560px]">
                <div className="flex min-h-14 items-center rounded-xl border border-white/10 bg-white p-1.5 shadow-2xl">
                  <Search className="ml-3 shrink-0 text-slate-500" size={20} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-w-0 flex-1 px-3 text-sm font-medium text-slate-950 outline-none"
                    placeholder="Search restaurants or cuisine"
                    aria-label="Search restaurants"
                  />
                  <Link to={`/restaurants${query ? `?search=${encodeURIComponent(query)}` : ''}`} className="hidden min-h-11 items-center rounded-lg bg-blue-700 px-5 text-sm font-bold text-white sm:flex">
                    Browse
                  </Link>
                </div>
                {query && (
                  <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 text-slate-950 shadow-xl">
                    {results.length ? results.map((item) => (
                      <Link key={item.id} to={`/restaurants/${item.slug}`} className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100">
                        <span>{item.name}</span><span className="ml-3 text-xs text-slate-600">{item.location}</span>
                      </Link>
                    )) : <p className="px-3 py-3 text-sm text-slate-600">No matching restaurants yet.</p>}
                  </div>
                )}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/restaurants" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-bold text-white shadow-lg transition hover:bg-blue-500">
                  Browse Restaurants <ArrowRight size={18} />
                </Link>
                <a href={`tel:${business.phoneTel}`} className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 text-sm font-bold text-white transition hover:bg-white hover:text-slate-950">
                  <Phone size={18} /> Call to Order
                </a>
              </div>
            </div>
          </div>
          <div className="relative hidden min-h-[560px] lg:block">
            <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1100&q=84" alt="A selection of freshly prepared food ready for delivery" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
            <div className="absolute inset-0 bg-slate-950/15" />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/50 bg-white p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-700"><MapPin size={21} /></span>
                <div><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Delivering around</p><p className="mt-1 font-heading text-base font-extrabold text-slate-950">Pacifico & North Siargao</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="grid grid-cols-2 gap-3">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=82" alt="Fresh pizza inspired by Siargao dining" className="h-64 w-full rounded-xl object-cover" loading="lazy" />
            <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=700&q=82" alt="Café drink delivered around Siargao" className="mt-8 h-64 w-full rounded-xl object-cover" loading="lazy" />
          </div>
          <div>
            <p className="section-label">About Kuya Pasabuy</p>
            <h2 className="font-heading text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">Bringing Siargao’s Best Straight to Your Doorstep</h2>
            <p className="mt-5 max-w-2xl leading-8 text-slate-700">Founded with a mission to bridge the gap between North Siargao’s unique food culture and your convenience. We specialize in swift, friendly deliveries across the northern coastline so you can focus on the waves, the coffee, and the island life.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                [Zap, 'Fast Delivery', 'Direct delivery to your villa or beach spot.'],
                [ShieldCheck, 'Local Service', 'Local knowledge of roads, resorts, and hidden gems.'],
                [HeartHandshake, 'Convenient', 'No complicated app required—just call or message.'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="border-l-2 border-blue-600 pl-4">
                  <Icon size={20} className="mb-2 text-blue-700" />
                  <h3 className="text-sm font-extrabold text-slate-950">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <div className="mb-8 max-w-2xl"><p className="section-label">Our Services</p><h2 className="section-title">Island services tailored for you</h2><p className="mt-3 leading-7 text-slate-600">From quick café runs to day-ahead trips from General Luna, we cover local purchasing and delivery needs.</p></div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="border-t-4 border-slate-200 bg-slate-50 p-6 transition hover:border-blue-600 hover:bg-white">
                <Icon size={28} className="text-blue-700" />
                <h3 className="mt-5 font-heading text-lg font-extrabold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{text}</p>
                <a href={`tel:${business.phoneTel}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700">Inquire now <ArrowRight size={15} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="mb-7 flex items-end justify-between">
          <div><p className="section-label">Browse by cuisine</p><h2 className="section-title">Food categories</h2></div>
          <Link to="/restaurants" className="hidden items-center gap-2 text-sm font-bold text-blue-700 sm:flex">All restaurants <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {cuisineFilters.slice(0, 12).map((category) => (
            <Link key={category} to={`/restaurants?cuisine=${encodeURIComponent(category)}`} className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-3 text-center shadow-sm transition hover:border-blue-300 hover:bg-blue-50">
              <UtensilsCrossed size={21} className="mb-2 text-blue-700" /><span className="text-sm font-bold text-slate-950">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-100/70">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <div className="mb-8 flex items-end justify-between"><div><p className="section-label">Explore Siargao</p><h2 className="section-title">Featured restaurants</h2></div><Link to="/restaurants" className="hidden items-center gap-2 text-sm font-bold text-blue-700 sm:flex">View all <ArrowRight size={16} /></Link></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{restaurants.slice(0, 6).map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
          <div><p className="section-label">How to Order</p><h2 className="section-title">Simple 3-step ordering</h2><p className="mt-4 leading-7 text-slate-700">No complicated apps or checkout. Send a direct message and let us confirm the details.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['1', 'Message your order', 'Send your dishes, restaurant, or purchasing list.'],
              ['2', 'We confirm', 'Kuya Pasabuy checks availability and the delivery fee.'],
              ['3', 'Fast delivery', 'Your order is purchased and brought to your location.'],
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-xl border border-slate-200 bg-white p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-sm font-extrabold text-white">{number}</span>
                <h3 className="mt-4 font-heading text-base font-extrabold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-700">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-blue-300">Delivery Coverage</p><h2 className="font-heading text-3xl font-extrabold">Serving North Siargao coastal spots</h2><p className="mt-4 leading-7 text-slate-200">Whether you're staying in Pacifico, Burgos, San Isidro, or another nearby area, call to confirm delivery availability.</p></div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {business.serviceAreas.map((area) => (
                <div key={area} className="flex min-h-16 items-center gap-3 border border-white/15 bg-white/5 px-4 text-sm font-bold text-white"><MapPin size={17} className="text-blue-300" /> {area}</div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm text-slate-300">General Luna is handled through day-ahead or scheduled runs. Del Carmen and other routes depend on rider availability.</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div><p className="section-label">Our Advantages</p><h2 className="section-title">Why Siargao chooses Kuya Pasabuy</h2><p className="mt-4 leading-8 text-slate-700">Professional delivery standards with the relaxed, hospitable spirit of island service.</p><div className="mt-6 space-y-3">{['Friendly and personalized service', 'Transparent, honest local pricing', 'Careful handling for hot and cold items'].map((item) => <div key={item} className="flex items-center gap-3 text-sm font-bold text-slate-800"><CheckCircle2 size={19} className="text-blue-700" />{item}</div>)}</div></div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Fast response', 'Direct WhatsApp, SMS, and phone communication.'],
              ['Local riders', 'Island knowledge and careful route handling.'],
              ['Super convenient', 'Send a list and let us handle the purchasing.'],
              ['Local support', 'A locally focused service for Siargao customers.'],
            ].map(([title, text]) => <article key={title} className="border border-slate-200 bg-white p-5"><h3 className="font-heading text-base font-extrabold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <p className="section-label">Frequently Asked Questions</p><h2 className="section-title">Before you order</h2>
          <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">{faqs.map(([question, answer]) => <details key={question} className="group py-1"><summary className="cursor-pointer list-none py-5 pr-8 font-heading text-base font-extrabold text-slate-950 marker:hidden">{question}</summary><p className="max-w-3xl pb-5 text-sm leading-7 text-slate-700">{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-8 rounded-2xl bg-blue-700 p-6 text-white sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-100">Direct Booking</p><h2 className="mt-3 font-heading text-3xl font-extrabold">Ready to Order? Message Us Now!</h2><p className="mt-4 max-w-2xl leading-7 text-blue-50">Send us a simple list of what you need. We’ll confirm availability and the delivery fee before you arrange the order.</p></div>
          <div className="flex flex-col gap-3">
            <a href={business.whatsapp} target="_blank" rel="noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-slate-950"><MessageCircle size={18} className="text-green-600" /> WhatsApp</a>
            <a href={`tel:${business.phoneTel}`} className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/50 px-5 text-sm font-bold text-white"><Phone size={18} /> {business.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
