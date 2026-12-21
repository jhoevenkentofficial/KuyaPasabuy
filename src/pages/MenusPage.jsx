import { Phone, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import { business } from '../data/business';

export default function MenusPage() {
  const [search, setSearch] = useState('');
  const [restaurant, setRestaurant] = useState('');
  const [category, setCategory] = useState('');
  const filtered = useMemo(() => restaurants.filter((item) =>
    `${item.name} ${item.location} ${item.cuisine.join(' ')}`.toLowerCase().includes(search.toLowerCase()) &&
    (!restaurant || item.name === restaurant) &&
    (!category || item.cuisine.includes(category))
  ), [search, restaurant, category]);
  const categories = [...new Set(restaurants.flatMap((item) => item.cuisine))].sort();

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <p className="section-label">Food directory</p><h1 className="section-title text-4xl">Siargao menus</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-700">Menu items and prices are being published only after source verification. Browse the restaurant catalog below or call for the latest menu.</p>
      <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_220px_220px]">
        <label className="flex min-h-12 items-center gap-3 rounded-lg bg-slate-100 px-4"><Search size={18} className="text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search menu or restaurant" className="w-full bg-transparent text-sm text-slate-950 outline-none" /></label>
        <select value={restaurant} onChange={(event) => setRestaurant(event.target.value)} className="min-h-12 rounded-lg border border-slate-300 bg-white px-4 text-sm font-bold text-slate-900"><option value="">All restaurants</option>{restaurants.map((item) => <option key={item.id}>{item.name}</option>)}</select>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-12 rounded-lg border border-slate-300 bg-white px-4 text-sm font-bold text-slate-900"><option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {filtered.length ? <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map((item) => (
        <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-heading text-xl font-extrabold text-slate-950">{item.name}</h2><p className="mt-2 text-sm text-slate-700">{item.location} • Menu under verification</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-wide text-blue-700">{item.cuisine.join(' • ')}</p>
          <div className="mt-5 grid grid-cols-2 gap-2"><Link to={`/restaurants/${item.slug}`} className="flex min-h-11 items-center justify-center rounded-lg border border-slate-300 text-sm font-bold text-slate-900">View restaurant</Link><a href={`tel:${business.phoneTel}`} className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 text-sm font-bold text-white"><Phone size={16} /> Call</a></div>
        </article>
      ))}</div> : <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"><h2 className="font-heading text-xl font-extrabold text-slate-950">No restaurants match</h2><p className="mt-2 text-sm text-slate-700">Clear a filter or try another search.</p></div>}
    </section>
  );
}
