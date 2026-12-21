import { useMemo, useState } from 'react';
import {
  ArrowRight, Bike, CalendarRange, CheckCircle2, Coffee, HeartHandshake, MapPin,
  MessageCircle, Phone, Search, ShoppingBag, ShieldCheck, Utensils, UtensilsCrossed, Zap,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  const results = useMemo(() => restaurants.filter((item) =>
    `${item.name} ${item.location} ${item.cuisine.join(' ')}`.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4), [query]);

  return (
    <>
      <section className="overflow-hidden border-b border-[#e9e3d6] bg-[#fbf8f0]">
        <div className="mx-auto grid min-h-[620px] max-w-[1240px] items-center gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-12 lg:py-8">
          <div className="hero-enter relative z-10 w-full min-w-0 max-w-[620px]">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold tracking-wide text-blue-800">
              <span className="h-2 w-2 rounded-full bg-blue-700" />
              Your Local Food Delivery Service in Siargao
            </p>
            <h1 className="font-heading text-[32px] font-extrabold leading-[1.12] tracking-tight text-slate-950 min-[375px]:text-[36px] sm:text-5xl lg:text-[56px]">
              Your <span className="text-blue-700">Favorite Food,</span>
              <br className="hidden sm:block" /> Delivered to Your <span className="text-blue-700">Doorstep.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
              Discover local restaurants, explore delicious food menus, and enjoy convenient food delivery around Pacifico and North Siargao with Kuya Pasabuy.
            </p>

            <form
              className="relative mt-6 max-w-[540px]"
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                navigate(`/restaurants${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`);
              }}
            >
              <div className="flex min-h-14 items-center rounded-xl border border-slate-300 bg-white px-2 shadow-[0_6px_20px_rgba(15,23,42,.06)] focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-700/15">
                <Search className="ml-2 shrink-0 text-slate-500" size={20} aria-hidden="true" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-slate-950 outline-none placeholder:text-slate-500"
                  placeholder="Search restaurants or cuisine"
                  aria-label="Search restaurants or cuisine"
                />
                <button type="submit" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800" aria-label="Search restaurants">
                  <ArrowRight size={19} />
                </button>
              </div>
              {query && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 text-slate-950 shadow-xl">
                  {results.length ? results.map((item) => (
                    <Link key={item.id} to={`/restaurants/${item.slug}`} className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-bold text-slate-900 hover:bg-slate-100">
                      <span>{item.name}</span><span className="ml-3 text-xs font-semibold text-slate-600">{item.location}</span>
                    </Link>
                  )) : <p className="px-3 py-3 text-sm text-slate-700">No matching restaurants yet.</p>}
                </div>
              )}
            </form>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link to="/restaurants" className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-bold text-white shadow-md transition hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
                Explore Restaurants <ArrowRight size={18} />
              </Link>
              <a href={`tel:${business.phoneTel}`} className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-blue-800 bg-white px-6 text-sm font-bold text-blue-900 transition hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
                <Phone size={18} /> Call to Order
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-slate-700">
              <li className="flex items-center gap-2"><CheckCircle2 size={17} className="text-blue-700" /> Local Food Delivery</li>
              <li className="flex items-center gap-2"><Phone size={16} className="text-blue-700" /> Easy Phone Ordering</li>
              <li className="flex items-center gap-2"><MapPin size={17} className="text-blue-700" /> Pacifico & North Siargao</li>
            </ul>
          </div>

          <div className="hero-enter relative mx-auto w-full min-w-0 max-w-[560px] lg:pl-2">
            <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full border-[10px] border-[#e8f0fc] sm:-right-5 sm:-top-5 sm:h-24 sm:w-24" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_18px_48px_rgba(15,23,42,.14)]">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
                alt="Freshly prepared food served at a local island table"
                className="h-[250px] w-full object-cover sm:h-[320px] lg:h-[390px]"
                fetchPriority="high"
              />
            </div>
            <div className="mt-3 grid grid-cols-[64px_64px_1fr] items-stretch gap-2 sm:grid-cols-[104px_104px_1fr] sm:gap-3">
              <img
                src="https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=300&q=80"
                alt="Colorful smoothie bowl"
                className="h-[76px] w-full rounded-lg object-cover sm:h-[88px]"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&w=300&q=80"
                alt="Local delivery rider ready to deliver an order"
                className="h-[76px] w-full rounded-lg object-cover sm:h-[88px]"
                loading="lazy"
              />
              <div className="flex min-w-0 items-center gap-2 rounded-lg border border-[#d9e3f2] bg-white px-2.5 py-2 sm:gap-3 sm:px-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-800 sm:h-11 sm:w-11"><Bike size={21} /></span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase leading-4 tracking-wide text-slate-600 sm:text-xs">Delivery coverage</p>
                  <p className="mt-0.5 text-xs font-extrabold leading-4 text-slate-950 sm:text-sm">Pacifico & North Siargao</p>
                </div>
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
