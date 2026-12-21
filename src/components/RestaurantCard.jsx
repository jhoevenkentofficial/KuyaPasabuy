import { MapPin, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RestaurantCard({ restaurant }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_24px_rgba(15,23,42,.07)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_32px_rgba(15,23,42,.11)]">
      <Link to={`/restaurants/${restaurant.slug}`} className="block">
        <div className="relative h-48 overflow-hidden bg-slate-100">
          <img src={restaurant.image} alt={`Representative dining atmosphere for ${restaurant.name}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-800 shadow-md">
            {restaurant.menuStatus === 'under-verification' ? 'Menu under verification' : '0 menu items'}
          </span>
        </div>
        <div className="p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-blue-700"><Utensils size={14} /> {restaurant.cuisine.join(' • ')}</div>
          <h2 className="mb-2 font-heading text-xl font-extrabold text-slate-950">{restaurant.name}</h2>
          <p className="mb-4 line-clamp-2 text-sm leading-6 text-slate-700">{restaurant.description}</p>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500"><MapPin size={16} /> {restaurant.location}</div>
        </div>
      </Link>
      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 p-4">
        <Link to={`/restaurants/${restaurant.slug}`} className="flex min-h-11 items-center justify-center rounded-lg border border-slate-300 text-sm font-bold text-slate-900">View Menu</Link>
        <a href="tel:+639167606652" className="flex min-h-11 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white">Call to Order</a>
      </div>
    </article>
  );
}
