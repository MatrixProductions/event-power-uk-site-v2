export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-brand-900/80 border-b border-white/10">
      <div className="container-p flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-accent-500 text-black grid place-items-center font-extrabold">MP</div>
          <div className="leading-tight">
            <div className="font-semibold">Matrix Productions</div>
            <div className="text-xs text-white/60">BS7909 Compliant</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#compliance" className="hover:text-white">BS7909</a>
          <a href="#showcase" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
          <a href="#contact" className="btn btn-primary">Get a quote</a>
        </nav>
        <a href="#contact" className="md:hidden btn btn-primary text-sm">Quote</a>
      </div>
    </header>
  );
}
