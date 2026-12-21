import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import { business } from '../data/business';

export default function MenusPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <p className="section-label">Food directory</p><h1 className="section-title text-4xl">Siargao menus</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-600">Our verified menu catalog is being updated restaurant by restaurant. To avoid publishing inaccurate prices, we will only add items and prices after official source verification.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{restaurants.map((restaurant) => (
        <article key={restaurant.id} className="rounded-3xl border border-slate-200 bg-white p-5">
          <h2 className="font-heading text-xl font-bold">{restaurant.name}</h2><p className="mt-2 text-sm text-slate-500">{restaurant.location} • Menu under verification</p>
          <div className="mt-5 grid grid-cols-2 gap-2"><Link to={`/restaurants/${restaurant.slug}`} className="flex min-h-11 items-center justify-center rounded-xl border border-slate-200 text-sm font-bold">View restaurant</Link><a href={`tel:${business.phoneTel}`} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#2563eb] text-sm font-bold text-white"><Phone size={16} /> Call</a></div>
        </article>
      ))}</div>
    </section>
  );
}
