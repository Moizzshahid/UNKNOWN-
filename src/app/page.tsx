"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, Search, Sparkles, Orbit, Layers3, FlaskConical, Compass, Command } from "lucide-react";

const departments = [
  { id: "01", name: "The Archive", route: "/archive", category: "DISCOVER", description: "A considered collection of visual ideas, digital culture and references worth keeping.", action: "Browse the collection", tone: "archive", icon: Layers3, count: "FIELD NOTES & REFERENCES" },
  { id: "02", name: "Playground", route: "/playground", category: "INTERACT", description: "Small digital worlds shaped by your movement. Explore particles, orbit and perspective.", action: "Enter the experiments", tone: "playground", icon: Orbit, count: "INTERACTIVE STUDIES" },
  { id: "03", name: "The Lab", route: "/studio", category: "MAKE", description: "Build posters, procedural patterns, colour systems and type-led compositions. Export your work.", action: "Open the workbench", tone: "lab", icon: FlaskConical, count: "CREATIVE TOOLS" },
  { id: "04", name: "The Unknown", route: "/unknown", category: "EXPERIENCE", description: "A quieter corner for unexpected moments, short stories and curious interactions.", action: "Step inside", tone: "unknown", icon: Compass, count: "OPEN-ENDED EXPERIENCES" },
];

function OrbitalMark() {
  const stage = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  return <div className="u-orbit-stage" ref={stage} onPointerMove={(event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - rect.left) / rect.width - .5, y: (event.clientY - rect.top) / rect.height - .5 });
  }} onPointerLeave={() => setPointer({ x: 0, y: 0 })} aria-label="An abstract orbital sculpture">
    <div className="u-orbit-grid" />
    <div className="u-orbit-halo" />
    <div className="u-orbit-ring u-ring-a" />
    <div className="u-orbit-ring u-ring-b" />
    <div className="u-orbit-ring u-ring-c" />
    <div className="u-orbit-core" style={{ transform: `translate(${pointer.x * 22}px, ${pointer.y * 22}px) rotate(${pointer.x * 12}deg)` }}><i /></div>
    <span className="u-orbit-coordinate u-coordinate-a">OBJECT 001<br />FORM IN MOTION</span>
    <span className="u-orbit-coordinate u-coordinate-b">FIG. 01 — UNKNOWN®</span>
    <span className="u-orbit-cross">✳</span>
  </div>;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => departments.filter((item) => (item.name + " " + item.category + " " + item.description).toLowerCase().includes(query.toLowerCase())), [query]);
  return <main className="u-home">
    <header className="u-header">
      <Link href="/" className="u-wordmark" aria-label="UNKNOWN home">UNKNOWN<span>®</span></Link>
      <nav className={menuOpen ? "u-nav is-open" : "u-nav"} aria-label="Main navigation">
        <a href="#departments" onClick={() => setMenuOpen(false)}>DEPARTMENTS</a>
        <Link href="/archive" onClick={() => setMenuOpen(false)}>ARCHIVE</Link>
        <Link href="/playground" onClick={() => setMenuOpen(false)}>PLAYGROUND</Link>
        <Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
      </nav>
      <div className="u-header-right"><span className="u-live"><i /> OPEN STUDIO</span><Link href="/studio" className="u-header-cta">START MAKING <ArrowUpRight size={14} /></Link></div>
      <button className="u-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <section className="u-hero">
      <div className="u-hero-meta"><span>AN INDEPENDENT DIGITAL SPACE</span><span>EST. 2026&nbsp; / &nbsp;IN PROGRESS</span></div>
      <div className="u-hero-main">
        <div className="u-hero-copy">
          <span className="u-kicker"><span /> A SPACE BEYOND THE OBVIOUS</span>
          <h1>Not everything<br />needs to be <em>known.</em></h1>
          <p className="u-hero-description">A digital space for curious minds. Discover ideas, play with interactions, make something of your own — and follow wherever it leads.</p>
          <div className="u-hero-actions"><Link href="/archive" className="u-button-dark">START EXPLORING <ArrowUpRight size={15} /></Link><a href="#departments" className="u-text-link">FIND YOUR WAY <ArrowDown size={14} /></a></div>
          <div className="u-hero-footnotes"><span>01 / DISCOVER</span><span>02 / INTERACT</span><span>03 / CREATE</span></div>
        </div>
        <OrbitalMark />
      </div>
      <div className="u-hero-bottom"><span>NO FEED. NO NOISE. JUST ROOM TO EXPLORE.</span><span>SCROLL TO WANDER ↓</span></div>
    </section>

    <section className="u-intro">
      <div className="u-intro-aside"><span className="u-micro">A DIFFERENT KIND OF INTERNET</span><span className="u-intro-symbol">↗</span></div>
      <div className="u-intro-copy"><h2>Curiosity is<br />a <em>good place</em><br />to start.</h2><p>UNKNOWN is not another platform asking for your attention. It is a set of small, intentional spaces — each with something different to discover, try or take away.</p></div>
      <span className="u-intro-index">A NOTE / 001</span>
    </section>

    <section className="u-departments" id="departments">
      <div className="u-section-heading"><div><span className="u-micro">FOUR WAYS IN / 001—004</span><h2>Choose a <em>direction.</em></h2></div><p>There is no correct order.<br />Start wherever your curiosity points.</p></div>
      <div className="u-department-tools"><label className="u-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a department..." aria-label="Find a department" /><kbd>/</kbd></label><span>{filtered.length.toString().padStart(2, "0")} SPACES TO EXPLORE</span></div>
      <div className="u-department-grid">
        {filtered.map((item) => { const Icon = item.icon; return <Link href={item.route} key={item.id} className={`u-department-card ${item.tone}`}>
          <div className="u-card-top"><span>{item.id} / 04</span><span>{item.category}</span></div>
          <div className="u-card-art"><div className="u-card-art-shape"><Icon strokeWidth={0.8} /></div><span className="u-card-art-index">{item.id}—UNKNOWN</span></div>
          <div className="u-card-bottom"><div><span className="u-card-count">{item.count}</span><h3>{item.name}</h3><p>{item.description}</p><span className="u-card-action">{item.action} <ArrowRight size={13} /></span></div><span className="u-card-arrow"><ArrowUpRight size={19} /></span></div>
        </Link>; })}
        {filtered.length === 0 && <div className="u-no-results">No spaces match that search. Try another word.</div>}
      </div>
      <div className="u-department-footer"><span>MADE TO BE USED, NOT JUST LOOKED AT.</span><span>SELECT A SPACE TO BEGIN ↗</span></div>
    </section>

    <section className="u-feature">
      <div className="u-feature-top"><span className="u-micro">A GOOD PLACE TO BEGIN</span><span>FEATURED / 001</span></div>
      <div className="u-feature-layout"><div className="u-feature-art"><div className="u-feature-grid" /><div className="u-feature-planet" /><div className="u-feature-orbit" /><span>STUDY 001<br />COLOUR / FORM / MOTION</span></div><div className="u-feature-copy"><span className="u-feature-tag">MAKE SOMETHING REAL</span><h2>Ideas are<br />better when<br />you <em>touch them.</em></h2><p>Start with a blank canvas. Shape a poster, generate a pattern or find a colour combination you want to keep. Your work stays in your browser until you export it.</p><Link href="/studio" className="u-button-light">OPEN THE LAB <ArrowUpRight size={15} /></Link><span className="u-feature-note">NO ACCOUNT · NO UPLOAD · PNG EXPORT</span></div></div>
    </section>

    <section className="u-principles"><span className="u-micro">THE THINKING BEHIND IT</span><h2>Less performance.<br /><em>More participation.</em></h2><div className="u-principle-list"><div><b>01</b><strong>Useful by design</strong><span>Every space should give you something to do, learn or take away.</span></div><div><b>02</b><strong>Made for people</strong><span>Clear interactions, thoughtful details and room to explore at your own pace.</span></div><div><b>03</b><strong>Open by default</strong><span>No account wall. No unnecessary setup. Just get into it.</span></div></div></section>

    <section className="u-closing"><span className="u-micro">THERE'S MORE THAN ONE WAY TO BEGIN</span><h2>Follow the<br /><em>interesting thing.</em></h2><Link href="/archive">TAKE A LOOK AROUND <ArrowUpRight size={15} /></Link><div className="u-closing-mark">?</div></section>
    <footer className="u-footer"><div className="u-footer-main"><Link href="/" className="u-footer-logo">UNKNOWN<sup>®</sup></Link><p>An independent digital space<br />for discovery, interaction and making.</p><div className="u-footer-links"><Link href="/archive">ARCHIVE</Link><Link href="/playground">PLAYGROUND</Link><Link href="/studio">THE LAB</Link><Link href="/unknown">THE UNKNOWN</Link><Link href="/about">ABOUT</Link></div></div><div className="u-footer-bottom"><span>© 2026 UNKNOWN®</span><span>INDEPENDENTLY MADE. ALWAYS IN PROGRESS.</span><a href="mailto:hello@unknown.studio">SAY HELLO ↗</a></div></footer>
  </main>;
}
