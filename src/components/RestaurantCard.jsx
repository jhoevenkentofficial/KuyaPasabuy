import { MapPin, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,.10)]">
      <Link to={`/restaurants/${restaurant.slug}`} className="block">
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <img src={restaurant.image} alt={`Representative dining atmosphere for ${restaurant.name}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
        </div>
        <div className="p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-[#2563eb]"><Utensils size={14} /> {restaurant.cuisine[0]}</div>
          <h2 className="mb-2 font-heading text-xl font-bold">{restaurant.name}</h2>
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-600">{restaurant.description}</p>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin size={16} /> {restaurant.location}</div>
        </div>
      </Link>
      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-4">
        <Link to={`/restaurants/${restaurant.slug}`} className="flex min-h-11 items-center justify-center rounded-xl border border-slate-200 text-sm font-bold text-slate-800">View details</Link>
        <a href="tel:+639167606652" className="flex min-h-11 items-center justify-center rounded-xl bg-[#2563eb] text-sm font-bold text-white">Call to Order</a>
      </div>
    </article>
  );
}
