"use client";
import { useEffect, useState } from "react";

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const menu = {
  "For the Table": [
    { name: "Bisque Risotto", desc: "Tomato, bisque, saffron butter, crisp king prawns", price: 850, image: img("photo-1476224203421-9ac39bcb3327") },
    { name: "Pumpkin Risotto", desc: "Roasted pumpkin, sage foam, brown butter, candied seeds", price: 650, image: img("photo-1621996346565-e3dbc646d9a9") },
    { name: "Mackerel", desc: "Romesco, betel leaf tempura, salsa verde", price: 750, image: img("photo-1519708227418-c8fd9a32b7a2") },
    { name: "Cotoletta", desc: "Balsamic onion, mornay, pomodoro sugo, bocconcini", price: 750, image: img("photo-1544025162-d76694265947") },
    { name: "Eggplant", desc: "Fried eggplant, pomodoro, ricotta, Parmesan, parsley panko, marigold oil", price: 650, image: img("photo-1625944230945-1b7dd3b949ab") },
  ],
  "To Finish": [
    { name: "Cake", desc: "Brown butter cake, fior di latte & thyme gelato, meringue", price: 400, image: img("photo-1551024506-0bccd828d307") },
    { name: "Cannoli", desc: "Tiramisu crémeux, mascarpone, espresso syrup, cocoa", price: 450, image: img("photo-1558961363-fa8fdf82db35") },
    { name: "Panna Cotta", desc: "Coconut panna cotta, compressed cucumber, aromatic granita", price: 350, image: img("photo-1488477181946-6428a0291777") },
  ],
  Beverages: [
    { name: "Verde Fresco", desc: "Cucumber, fennel, mint", price: 275, image: img("photo-1553530666-ba11a7da3888") },
    { name: "Rosso d'Estate", desc: "Strawberry, balsamic, basil", price: 295, image: img("photo-1497534446932-c925b458314e") },
    { name: "Pesca & Timo", desc: "Peach, thyme", price: 295, image: img("photo-1437418747212-8d9709afab22") },
    { name: "Rosa Selvatica", desc: "Watermelon, basil, pepper", price: 275, image: img("photo-1587049352846-4a222e784d38") },
    { name: "Orto Rosso", desc: "Tomato, basil, lemon", price: 325, image: img("photo-1546173159-315724a31696") },
    { name: "Rubino", desc: "Hibiscus, grape", price: 295, image: img("photo-1556679343-c7306c1976bc") },
    { name: "Ananas Affumicato", desc: "Charred pineapple, tea", price: 295, image: img("photo-1589820296156-2454bb8a6ad1") },
    { name: "Limone Classico", desc: "Classic lemonade", price: 195, image: img("photo-1621263764928-df1444c5e859") },
    { name: "Limone & Basilico", desc: "Lemon, basil", price: 225, image: img("photo-1523677011781-c91d1bbe2f9e") },
  ],
};

const gallery = [
  "photo-1621996346565-e3dbc646d9a9",
  "photo-1476224203421-9ac39bcb3327",
  "photo-1551024506-0bccd828d307",
  "photo-1497534446932-c925b458314e",
];

export default function Home() {
  const [tab, setTab] = useState("For the Table");
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar starts fully transparent over the hero video, then solidifies on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidNav = scrolled || navOpen;

  // Reveal sections on scroll
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-300 ${
          solidNav
            ? "bg-cream/95 backdrop-blur border-burgundy/10 shadow-sm"
            : "bg-transparent border-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-5 py-3">
          <div className="flex items-center justify-between">
            <a href="#top" className="flex items-center gap-2 sm:gap-3" onClick={() => setNavOpen(false)}>
              <img src="/logo.png" alt="Grana logo" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover" />
              <span className={`text-xl sm:text-2xl italic transition-colors duration-300 ${solidNav ? "text-burgundy" : "text-cream"}`}>
                grana.
              </span>
            </a>
            <div
              className={`hidden md:flex gap-8 text-sm tracking-widest uppercase transition-colors duration-300 ${
                solidNav ? "text-burgundy" : "text-cream"
              }`}
            >
              <a className="nav-link" href="#brand">The Brand</a>
              <a className="nav-link" href="#menu">Menu</a>
              <a className="nav-link" href="#real-menu">Full Menu</a>
              <a className="nav-link" href="#gallery">Gallery</a>
              <a className="nav-link" href="#visit">Visit Us</a>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="tel:+919021338564"
                className={`btn-smooth hidden sm:inline-block px-4 md:px-5 py-2 rounded-full text-xs md:text-sm tracking-wide transition-colors duration-300 ${
                  solidNav ? "bg-burgundy text-cream" : "bg-gold text-burgundy"
                }`}
              >
                Reserve a Table
              </a>
              <a
                href="tel:+919021338564"
                aria-label="Call to reserve"
                className={`sm:hidden btn-smooth p-2.5 rounded-full transition-colors duration-300 ${
                  solidNav ? "bg-burgundy text-cream" : "bg-gold text-burgundy"
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setNavOpen((open) => !open)}
                aria-label={navOpen ? "Close menu" : "Open menu"}
                aria-expanded={navOpen}
                className={`md:hidden p-2 transition-colors duration-300 ${solidNav ? "text-burgundy" : "text-cream"}`}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  {navOpen ? (
                    <>
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </>
                  ) : (
                    <>
                      <path d="M3 6h18" />
                      <path d="M3 12h18" />
                      <path d="M3 18h18" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {navOpen && (
            <div className="md:hidden mt-3 border-t border-burgundy/10 pt-3 pb-1 flex flex-col gap-1">
              {[
                ["The Brand", "#brand"],
                ["Menu", "#menu"],
                ["Full Menu", "#real-menu"],
                ["Gallery", "#gallery"],
                ["Visit Us", "#visit"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setNavOpen(false)}
                  className="py-2.5 text-sm tracking-widest uppercase text-burgundy border-b border-burgundy/5"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero with background video */}
      <section
        id="top"
        className="relative min-h-[100svh] flex flex-col items-center justify-center text-center px-5 pt-24 pb-16 overflow-hidden text-cream bg-[#120f0d]"
      >
        <video
          className="hero-video absolute inset-0 w-full h-full object-cover"
          src="/front.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
          <img
            src="/logo.png"
            alt="Grana"
            className="hero-in w-24 h-24 sm:w-36 sm:h-36 rounded-full object-cover shadow-2xl"
            style={{ "--hero-delay": "0ms" }}
          />
          <h1 className="hero-in text-5xl sm:text-7xl md:text-8xl italic mt-5 sm:mt-6" style={{ "--hero-delay": "150ms" }}>
            grana.
          </h1>
          <p
            className="hero-in tracking-[0.25em] sm:tracking-[0.35em] uppercase text-gold mt-4 text-xs sm:text-sm"
            style={{ "--hero-delay": "300ms" }}
          >
            Progressive Italian Dining
          </p>
          <p className="hero-in mt-4 text-sm sm:text-base text-cream/85 max-w-xl px-2" style={{ "--hero-delay": "450ms" }}>
            Handmade pasta and risotto from the fire, in the heart of Kothrud, Pune.
          </p>
          <div
            className="hero-in flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 w-full sm:w-auto px-4 sm:px-0"
            style={{ "--hero-delay": "600ms" }}
          >
            <a href="#menu" className="btn-smooth bg-gold text-burgundy px-7 py-3 rounded-full font-semibold">View Menu</a>
            <a href="https://wa.me/919021338564" className="btn-smooth border border-cream/60 px-7 py-3 rounded-full">WhatsApp Us</a>
          </div>
        </div>

        <a
          href="#brand"
          aria-label="Scroll to The Brand"
          className="scroll-cue absolute bottom-8 z-10 text-cream/90 text-xs tracking-[0.3em] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
        >
          Scroll
        </a>
      </section>

      {/* Brand */}
      <section id="brand" className="relative overflow-hidden bg-cream py-16 sm:py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div data-reveal="left" className="brand-frame relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/50" />
            <video
              src="/second.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-label="A glimpse of Grana"
              className="relative w-full h-[300px] sm:h-[420px] md:h-[560px] object-cover rounded-[1.5rem] shadow-2xl"
            />
          </div>

          <div data-reveal="right">
            <p className="tracking-[0.35em] uppercase text-wine text-xs">The Brand</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl italic text-burgundy mt-3 leading-tight">
              Italy, reimagined
              <br />
              <span className="text-wine">in Kothrud.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-700">
              Grana is progressive Italian dining — the soul of an Italian kitchen, plated with a
              modern hand. Pasta is made by hand, risotto comes from the fire, and familiar flavours
              arrive somewhere new: saffron butter and crisp king prawns, betel leaf tempura beside
              salsa verde, marigold oil over fried eggplant and ricotta.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone-700">
              It is Italian food that respects where it comes from, and is curious about where it can
              go — served in the heart of Kothrud, Pune.
            </p>
            <a href="#menu" className="btn-smooth inline-block mt-8 border border-burgundy/50 text-burgundy px-6 py-3 rounded-full text-xs sm:text-sm tracking-widest uppercase">
              Explore the Menu
            </a>
          </div>
        </div>
      </section>

      {/* Menu with images */}
      <section id="menu" className="max-w-6xl mx-auto px-5 py-16 scroll-mt-20">
        <div data-reveal>
          <p className="tracking-[0.35em] uppercase text-wine text-xs text-center">Menus</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl italic text-burgundy text-center mt-3">Our Menu</h2>
        </div>
        <div data-reveal className="flex justify-center gap-2 sm:gap-3 mt-8 flex-wrap">
          {Object.keys(menu).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`btn-smooth px-4 sm:px-6 py-2 rounded-full border text-sm sm:text-base ${tab === t ? "bg-burgundy text-cream" : "border-burgundy/40 text-burgundy"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-10">
          {menu[tab].map((item) => (
            <article key={item.name} className="menu-card bg-white/60 rounded-2xl overflow-hidden border border-burgundy/10">
              <div className="overflow-hidden h-48">
                <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-xl text-burgundy">{item.name}</h3>
                  <span className="flex-1 border-b border-dotted border-stone-400" />
                  <span className="font-semibold">₹{item.price}</span>
                </div>
                <p className="italic text-stone-600 mt-2 text-sm">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="text-center text-sm text-stone-500 mt-8">A 5% GST will be levied on all bills. Food images are illustrative.</p>
      </section>

      {/* The real / printed menu */}
      <section id="real-menu" className="max-w-5xl mx-auto px-5 py-16 scroll-mt-24">
        <div
          data-reveal
          className="relative bg-[#fffaf0] border border-gold/40 rounded-3xl shadow-sm px-5 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16"
        >
          <div className="text-center max-w-2xl mx-auto">
            <p className="tracking-[0.35em] uppercase text-wine text-[11px] sm:text-xs">The Grana Menu</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl italic text-burgundy mt-3">Our Kitchen, In Full</h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600">
              Handmade pasta, risotto from the fire, and plates that wander off the familiar map.
              This is the complete menu as printed at the restaurant.
            </p>
          </div>

          <div className="md:columns-2 md:gap-14 mt-10 sm:mt-12">
            {Object.entries(menu).map(([category, items]) => (
              <div key={category} className="break-inside-avoid mb-10">
                <h3 className="text-xl sm:text-2xl italic text-burgundy pb-2 border-b border-gold/50">
                  {category}
                </h3>
                <ul className="mt-4 space-y-4">
                  {items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[15px] sm:text-base text-burgundy">{item.name}</span>
                        <span className="flex-1 border-b border-dotted border-stone-400/70" />
                        <span className="text-sm sm:text-base font-semibold">₹{item.price}</span>
                      </div>
                      <p className="text-xs sm:text-sm italic text-stone-600 mt-1 leading-relaxed">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-2">
            <p className="text-[11px] sm:text-xs text-stone-500">A 5% GST will be levied on all bills.</p>
            <a
              href="tel:+919021338564"
              className="btn-smooth inline-block mt-5 bg-burgundy text-cream px-6 py-3 rounded-full text-xs sm:text-sm tracking-widest uppercase"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-5 py-16 scroll-mt-20">
        <h2 data-reveal className="text-3xl sm:text-4xl italic text-burgundy text-center">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8">
          {gallery.map((id, i) => (
            <img
              key={id}
              data-reveal="scale"
              style={{ "--reveal-delay": `${i * 120}ms` }}
              src={img(id)}
              alt="Grana gallery"
              loading="lazy"
              className="rounded-xl h-36 sm:h-48 w-full object-cover"
            />
          ))}
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="bg-burgundy text-cream py-16 sm:py-20 px-5 text-center scroll-mt-20">
        <div data-reveal>
          <img src="/logo.png" alt="Grana" className="w-20 h-20 rounded-full object-cover mx-auto" />
          <h2 className="text-3xl sm:text-4xl italic mt-4">Visit Us</h2>
          <p className="mt-3 text-cream/80">Mayur Colony, Mrutyunjay Society Rd, Kothrud, Pune</p>
        </div>
        <div data-reveal className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 mt-8 max-w-sm sm:max-w-none mx-auto">
          <a className="btn-smooth bg-gold text-burgundy px-6 py-3 rounded-full font-semibold" href="tel:+919021338564">Call 90213 38564</a>
          <a className="btn-smooth border border-cream/60 px-6 py-3 rounded-full" href="https://wa.me/919021338564">WhatsApp</a>
          <a className="btn-smooth border border-cream/60 px-6 py-3 rounded-full" href="https://instagram.com/granapune" target="_blank" rel="noreferrer">Instagram @granapune</a>
          <a className="btn-smooth border border-cream/60 px-6 py-3 rounded-full" href="https://www.google.com/maps/search/Grana+Kothrud+Pune" target="_blank" rel="noreferrer">Google Maps</a>
        </div>
        <p className="text-xs text-cream/50 mt-12">Concept website prepared for Grana.</p>
      </section>
    </main>
  );
}
