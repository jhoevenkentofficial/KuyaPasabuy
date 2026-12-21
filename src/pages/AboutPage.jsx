export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <div className="grid gap-10 md:grid-cols-[1fr_.8fr] md:items-center">
        <div><p className="section-label">About Kuya Pasabuy</p><h1 className="section-title text-4xl">Local help for island orders</h1><p className="mt-5 leading-8 text-slate-600">Kuya Pasabuy helps customers in Siargao arrange food, café, convenience, and pasabuy orders. We focus on clear direct communication, local knowledge, and confirmed delivery details.</p><p className="mt-4 leading-8 text-slate-600">Our browsing directory helps customers discover dining options. This website is a brochure only: orders are confirmed by phone and are not paid or tracked online.</p></div>
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=82" alt="Island coast in Siargao" className="h-[420px] w-full rounded-[32px] object-cover" loading="lazy" />
      </div>
    </section>
  );
}
