export default function Compliance() {
  return (
    <section id="compliance" className="bg-brand-800/40 border-y border-white/10">
      <div className="container-p py-24 sm:py-32 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold">BS7909 Compliance</h2>
          <p className="text-white/70 mt-4">
            BS 7909 is the UK code of practice covering temporary electrical systems for entertainment and related
            purposes. Our approach aligns with the standard to ensure electrical safety across the full lifecycle
            of your event.
          </p>
          <ul className="mt-6 space-y-3 text-white/90">
            <li>• Design and load calculations</li>
            <li>• Selection of equipment and protective devices</li>
            <li>• Inspection & testing (continuity, insulation resistance, RCD tests, earth fault loop impedance)</li>
            <li>• Documentation pack and completion certificate</li>
            <li>• Competence of personnel and clear accountability</li>
          </ul>
          <p className="text-white/60 text-sm mt-6">
            Note: BS 7909 is a code of practice — we follow its guidance and produce documentation to evidence
            the design, verification and safe operation of the system.
          </p>
        </div>

        <div className="card p-6">
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Planning", "Load schedule & single-line"],
              ["Installation", "Safe routing, earthing"],
              ["Verification", "Inspections & test reports"],
              ["Sign-off", "Completion certificate"]
            ].map(([title, desc]) => (
              <div key={title} className="p-4 rounded-xl border border-white/10 bg-white/5">
                <div className="text-accent-500 font-semibold">{title}</div>
                <div className="text-white/70 text-sm mt-1">{desc}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3">
            <img src="/images/bs7909-badge.svg" alt="BS7909 badge" className="h-12 w-12"/>
            <div className="text-white/80 text-sm">
              BS7909-aligned process and paperwork, delivered by experienced practitioners.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
