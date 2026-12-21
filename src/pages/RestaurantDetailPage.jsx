import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { restaurants } from '../data/restaurants';
import RestaurantCard from '../components/RestaurantCard';
import { business } from '../data/business';

export default function RestaurantDetailPage() {
  const { slug } = useParams();
  const restaurant = restaurants.find((item) => item.slug === slug);
  useEffect(() => {
    if (restaurant) {
      document.title = `${restaurant.name} Menu & Delivery | Kuya Pasabuy Siargao`;
    }
  }, [restaurant]);
  if (!restaurant) return <section className="mx-auto max-w-[1240px] px-4 py-20 text-center"><h1 className="text-3xl font-bold">Restaurant not found</h1><Link className="mt-5 inline-block text-[#2563eb]" to="/restaurants">Back to restaurants</Link></section>;

  const related = restaurants.filter((item) => item.id !== restaurant.id).slice(0, 3);
  return (
    <>
      <section className="relative h-[300px] overflow-hidden bg-slate-950 sm:h-[360px]">
        <img src={restaurant.image} alt={`Dining atmosphere associated with ${restaurant.name}`} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,.92),rgba(15,23,42,.45)_58%,rgba(15,23,42,.18))]" />
        <div className="relative mx-auto flex h-full max-w-[1240px] items-end px-4 pb-10 sm:px-6">
          <div className="text-white"><Link to="/restaurants" className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-white/80"><ArrowLeft size={16} /> Restaurants</Link><h1 className="font-heading text-4xl font-extrabold sm:text-5xl">{restaurant.name}</h1><p className="mt-3 flex items-center gap-2 text-sm font-semibold"><MapPin size={17} /> {restaurant.location}</p></div>
        </div>
      </section>
      <section className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6">
        <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb"><Link to="/" className="hover:text-slate-900">Home</Link> / <Link to="/restaurants" className="hover:text-slate-900">Restaurants</Link> / <span className="text-slate-900">{restaurant.name}</span></nav>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="section-label">About</p><h2 className="section-title">{restaurant.cuisine.join(' • ')}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{restaurant.description}</p>
            <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6"><h2 className="font-heading text-xl font-bold">Menu currently under verification</h2><p className="mt-2 text-sm leading-7 text-slate-600">Verified menu items and prices are not yet published for this restaurant. Call Kuya Pasabuy to ask for the current menu and confirm availability.</p></div>
            <p className="mt-4 text-sm font-semibold text-slate-500">Menu prices and availability are subject to change. Please call Kuya Pasabuy Siargao to confirm your order and delivery fee.</p>
          </div>
          <aside className="h-fit rounded-3xl bg-slate-950 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-blue-400">Direct order</p><h2 className="mt-2 font-heading text-2xl font-bold">Call to order</h2><p className="mt-3 text-sm leading-6 text-slate-300">{business.phoneDisplay}</p>
            <a href={`tel:${business.phoneTel}`} className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2563eb] text-sm font-bold"><Phone size={18} /> Call now</a>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-[1240px] px-4 pb-12 sm:px-6"><h2 className="section-title mb-6">More restaurants</h2><div className="grid gap-5 md:grid-cols-3">{related.map((item) => <RestaurantCard key={item.id} restaurant={item} />)}</div></section>
    </>
  );
}
