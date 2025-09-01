import React, { useMemo, useState } from "react";

export default function Website() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    e.currentTarget.reset();
  }

  const nav = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen scroll-smooth bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-500 text-white font-bold">PT</div>
            <span className="text-lg font-semibold tracking-tight">Portfolio</span>
          </a>
          <nav className="hidden gap-6 md:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-sm font-medium text-slate-300 hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <button
            className="md:hidden text-slate-200"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
          >
            ☰
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-800">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-slate-200 hover:bg-slate-900"
              >
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <section id="home" className="p-16 text-center">
        <h1 className="text-4xl font-bold text-cyan-400">Sound Tower</h1>
        <p className="mt-4 text-slate-300">Reimagining Karystos through sound, space, and urban harmony.</p>
        <img src="/images/sound-tower_cover.jpg" alt="Sound Tower" className="mx-auto mt-8 max-w-xl rounded-xl shadow-lg"/>
      </section>

      <section id="about" className="p-16 border-t border-slate-800">
        <h2 className="text-3xl font-bold mb-4">About Me</h2>
        <p className="text-slate-300">
          I am an architect who explores the intersection of sustainability, culture, and urban resilience...
        </p>
      </section>

      <section id="contact" className="p-16 border-t border-slate-800">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <form onSubmit={onSubmit} className="grid gap-4 max-w-md mx-auto">
          <input name="name" placeholder="Name" className="rounded-lg border border-slate-700 bg-slate-900 p-2"/>
          <input name="email" type="email" placeholder="Email" className="rounded-lg border border-slate-700 bg-slate-900 p-2"/>
          <textarea name="message" placeholder="Message" rows={4} className="rounded-lg border border-slate-700 bg-slate-900 p-2"/>
          <button type="submit" className="rounded-lg bg-cyan-600 px-4 py-2 font-semibold text-white">Send</button>
          {sent && <p className="text-green-400">Message sent!</p>}
        </form>
      </section>

      <footer className="p-6 border-t border-slate-800 text-center text-slate-400">
        © {year} Portfolio. All rights reserved.
      </footer>
    </div>
  );
}