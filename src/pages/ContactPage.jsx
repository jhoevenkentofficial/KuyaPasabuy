import { Facebook, MessageCircle, Phone } from 'lucide-react';
import { business } from '../data/business';

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <p className="section-label">Contact</p><h1 className="section-title text-4xl">Talk to Kuya Pasabuy</h1><p className="mt-3 text-slate-600">Call or message us to confirm menu availability, delivery areas, and fees.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <a href={`tel:${business.phoneTel}`} className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-blue-300"><Phone className="text-blue-700" /><h2 className="mt-5 font-heading text-xl font-extrabold text-slate-950">Call or SMS</h2><p className="mt-2 text-sm text-slate-700">{business.phoneDisplay}</p></a>
        <a href={business.whatsapp} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-green-200"><MessageCircle className="text-green-600" /><h2 className="mt-5 font-heading text-xl font-bold">WhatsApp</h2><p className="mt-2 text-sm text-slate-600">Start a chat</p></a>
        <a href={business.messenger} target="_blank" rel="noreferrer" className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-blue-200"><Facebook className="text-blue-600" /><h2 className="mt-5 font-heading text-xl font-bold">Messenger</h2><p className="mt-2 text-sm text-slate-600">Send a message</p></a>
      </div>
    </section>
  );
}
