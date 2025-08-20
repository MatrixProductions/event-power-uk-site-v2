export default function Services() {
  const services = [
    { title: "Temporary Power Design & Supply", desc: "Load assessments, single-line drawings, and complete kit lists sized to your event.", icon: "⚡" },
    { title: "Generator Hire & Cabling", desc: "Quiet, efficient sets with correctly sized distro, cabling, earthing and protection.", icon: "🔌" },
    { title: "Power Distribution Units", desc: "Rugged PDUs and stage boxes with monitoring and RCD/RCBO protection.", icon: "🧰" },
    { title: "On-site Technicians", desc: "Competent BS7909 practitioners for install, verification, and energisation.", icon: "👷" }
  ];

  return (
    <section id="services" className="container-p py-24 sm:py-32">
      <h2 className="text-3xl sm:text-4xl font-bold">Our Services</h2>
      <p className="text-white/70 mt-3 max-w-2xl">
        From concept to sign-off, we deliver end-to-end temporary electrical systems so you can focus on the show.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => (
          <div key={s.title} className="card p-6">
            <div className="text-3xl">{s.icon}</div>
            <div className="mt-4 font-semibold text-lg">{s.title}</div>
            <div className="mt-2 text-white/70 text-sm">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
