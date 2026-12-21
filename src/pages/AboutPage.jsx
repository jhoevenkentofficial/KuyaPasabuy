export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6">
      <div className="grid gap-10 md:grid-cols-[1fr_.8fr] md:items-center">
        <div><p className="section-label">About Kuya Pasabuy</p><h1 className="section-title text-4xl">Bringing Siargao’s best straight to your doorstep</h1><p className="mt-5 leading-8 text-slate-700">Founded with a mission to bridge the gap between North Siargao’s food culture and customer convenience, Kuya Pasabuy specializes in friendly local delivery across the northern coastline.</p><p className="mt-4 leading-8 text-slate-700">We arrange food delivery, café and coffee orders, pasabuy trips, and selected day-ahead purchases from General Luna. Our browsing directory helps customers discover dining options, while every order is confirmed directly by phone or message.</p></div>
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=82" alt="Island coast in Siargao" className="h-[420px] w-full rounded-[32px] object-cover" loading="lazy" />
      </div>
    </section>
  );
}
