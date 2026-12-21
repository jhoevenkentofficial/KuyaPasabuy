import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import { cuisineFilters, locationFilters, restaurants } from '../data/restaurants';

export default function RestaurantsPage() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const cuisine = params.get('cuisine') || '';
  const location = params.get('location') || '';

  const filtered = useMemo(() => restaurants.filter((restaurant) => {
    const text = `${restaurant.name} ${restaurant.location} ${restaurant.cuisine.join(' ')}`.toLowerCase();
    return text.includes(search.toLowerCase()) &&
      (!cuisine || restaurant.cuisine.includes(cuisine)) &&
      (!location || restaurant.location === location);
  }), [search, cuisine, location]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  };

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <div className="mb-8"><p className="section-label">Restaurant directory</p><h1 className="section-title text-4xl">Restaurants in Siargao</h1><p className="mt-3 max-w-2xl text-slate-600">Browse local dining options. Menus and availability must be confirmed before ordering.</p></div>
      <div className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_220px_220px]">
        <label className="flex min-h-12 items-center gap-3 rounded-lg bg-slate-100 px-4"><Search size={18} className="text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search restaurants" className="w-full bg-transparent text-sm text-slate-950 outline-none" /></label>
        <select value={cuisine} onChange={(event) => updateParam('cuisine', event.target.value)} className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold"><option value="">All cuisines</option>{cuisineFilters.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={location} onChange={(event) => updateParam('location', event.target.value)} className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold"><option value="">All locations</option>{locationFilters.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {filtered.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div> : <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"><h2 className="font-heading text-xl font-bold">No restaurants found</h2><p className="mt-2 text-sm text-slate-500">Try clearing a filter or searching another name.</p></div>}
    </section>
  );
}
