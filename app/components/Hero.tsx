export default function Hero() {
  return (
    <section className="relative">
      <div className="absolute inset-0 -z-10">
        <img src="/images/hero.svg" alt="Event power hero" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/30 via-brand-900/70 to-brand-900"></div>
      </div>
      <div className="container-p py-28 sm:py-40 text-center">
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm bg-white/10 px-3 py-1 rounded-full border border-white/10">
          <span className="h-2 w-2 rounded-full bg-accent-500"></span>
          Safe, reliable temporary power
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight">
          BS7909 Compliant Event Power Solutions
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-white/80">
          Design, distribution and on-site verification for festivals, touring, corporate shows and broadcasts — delivered by
          seasoned engineers who put safety first.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a href="#contact" className="btn btn-primary">Get a quote</a>
          <a href="#compliance" className="btn btn-secondary">How we ensure BS7909</a>
        </div>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          {["Generators", "Power Distribution", "Cabling", "On-site Techs"].map((t) => (
            <div key={t} className="card p-4">
              <div className="text-accent-500 text-sm font-medium">Included</div>
              <div className="mt-1 text-lg font-semibold">{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
