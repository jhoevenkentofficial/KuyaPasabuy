import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Search, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import { restaurants, cuisineFilters } from '../data/restaurants';
import { business } from '../data/business';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => restaurants.filter((item) => `${item.name} ${item.location} ${item.cuisine.join(' ')}`.toLowerCase().includes(query.toLowerCase())).slice(0, 3), [query]);

  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=82" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" fetchPriority="high" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,.98)_0%,rgba(15,23,42,.82)_52%,rgba(15,23,42,.20)_100%)]" />
        <div className="relative mx-auto max-w-[1240px] px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em]">Food delivery across Siargao</p>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] sm:text-5xl md:text-6xl">Find food. We’ll bring it to you.</h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">Browse Siargao dining options and call Kuya Pasabuy directly to confirm the menu and delivery fee.</p>
            <div className="mt-8 flex max-w-xl items-center rounded-2xl bg-white p-2 shadow-2xl">
              <Search className="ml-3 shrink-0 text-slate-400" size={20} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 px-3 py-3 text-sm text-slate-900 outline-none" placeholder="Restaurant, cuisine, or location" aria-label="Search restaurants" />
              <Link to={`/restaurants${query ? `?search=${encodeURIComponent(query)}` : ''}`} className="hidden min-h-11 items-center rounded-xl bg-[#2563eb] px-5 text-sm font-bold sm:flex">Search</Link>
            </div>
            {query && <div className="mt-3 rounded-2xl bg-white p-2 text-slate-900 shadow-xl">{results.length ? results.map((item) => <Link key={item.id} to={`/restaurants/${item.slug}`} className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-bold hover:bg-slate-50"><span>{item.name}</span><span className="text-xs text-slate-500">{item.location}</span></Link>) : <p className="px-3 py-3 text-sm text-slate-500">No matching restaurants yet.</p>}</div>}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <div><p className="section-label">Browse</p><h2 className="section-title">Food categories</h2></div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {cuisineFilters.slice(0, 12).map((category) => (
            <Link key={category} to={`/restaurants?cuisine=${encodeURIComponent(category)}`} className="flex min-h-28 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:border-blue-200 hover:bg-blue-50">
              <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#eef4ff] text-[#2563eb]"><UtensilsCrossed size={20} /></span>
              <span className="text-sm font-bold">{category}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
          <div className="mb-8 flex items-end justify-between"><div><p className="section-label">Explore Siargao</p><h2 className="section-title">Popular restaurants</h2></div><Link to="/restaurants" className="hidden items-center gap-2 text-sm font-bold text-[#2563eb] sm:flex">View all <ArrowRight size={16} /></Link></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{restaurants.slice(0, 6).map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6">
        <div className="grid gap-8 rounded-[32px] bg-slate-950 p-6 text-white sm:p-10 md:grid-cols-[1.2fr_.8fr] md:items-center">
          <div><p className="mb-3 text-xs font-bold uppercase tracking-[.14em] text-blue-400">How to order</p><h2 className="font-heading text-3xl font-extrabold">One call. Your order handled.</h2><p className="mt-4 max-w-xl leading-7 text-slate-300">Tell us what you want, where you are, and when you need it. We’ll confirm availability and the delivery fee directly by phone.</p><Link to="/how-to-order" className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-slate-950">See the steps</Link></div>
          <div className="grid grid-cols-3 gap-3 text-center">{['1. Message', '2. Confirm', '3. Deliver'].map((step) => <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs font-bold leading-5">{step}</div>)}</div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 pb-14 sm:px-6">
        <div className="mb-6"><p className="section-label">Delivery</p><h2 className="section-title">Coverage areas</h2></div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">{business.serviceAreas.map((area) => <div key={area} className="flex min-h-16 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold"><MapPin size={18} className="text-[#2563eb]" /> {area}</div>)}</div>
        <p className="mt-4 text-sm text-slate-500">Availability and delivery fees vary by location and rider capacity.</p>
      </section>
    </>
  );
}
