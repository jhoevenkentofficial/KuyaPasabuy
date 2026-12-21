import { MessageCircle, Phone, Search } from 'lucide-react';
import { business } from '../data/business';

const steps = [
  { icon: Search, title: 'Browse or tell us what you want', text: 'Explore restaurants on this website or send us the restaurant and dishes you are looking for.' },
  { icon: MessageCircle, title: 'Send your details', text: 'Share your order, delivery location, landmark, preferred time, and contact details.' },
  { icon: Phone, title: 'Confirm and receive', text: 'We confirm menu availability and the delivery fee before purchasing and arranging delivery.' },
];

export default function HowToOrderPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <p className="section-label">Simple ordering</p><h1 className="section-title text-4xl">How to order</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{steps.map(({ icon: Icon, title, text }, index) => <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef4ff] text-[#2563eb]"><Icon size={22} /></div><p className="mb-2 text-xs font-bold text-[#2563eb]">Step {index + 1}</p><h2 className="font-heading text-xl font-bold">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p></article>)}</div>
      <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl bg-slate-950 p-7 text-white sm:flex-row sm:items-center"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-blue-400">Ready?</p><h2 className="mt-2 font-heading text-2xl font-bold">Call Kuya Pasabuy at {business.phoneDisplay}</h2></div><a href={`tel:${business.phoneTel}`} className="flex min-h-12 items-center gap-2 rounded-xl bg-[#2563eb] px-6 text-sm font-bold"><Phone size={18} /> Call to Order</a></div>
    </section>
  );
}
