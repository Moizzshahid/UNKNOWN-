"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";

const departments = [
  { number: "01", name: "ARCHIVE", descriptor: "A collection of things worth finding.", href: "/archive", index: "DISCOVER" },
  { number: "02", name: "PLAYGROUND", descriptor: "Small worlds. Unexpected interactions.", href: "/playground", index: "INTERACT" },
  { number: "03", name: "THE LAB", descriptor: "A place to make something from nothing.", href: "/lab", index: "CREATE" },
  { number: "04", name: "THE UNKNOWN", descriptor: "Experiences that don't fit elsewhere.", href: "/unknown", index: "EXPERIENCE" }
];

function OrbitalMark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const move = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      node.style.setProperty("--px", String(x));
      node.style.setProperty("--py", String(y));
    };
    const reset = () => { node.style.setProperty("--px", "0"); node.style.setProperty("--py", "0"); };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => { node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", reset); };
  }, []);
  return <div className="orbital-stage" ref={ref} aria-label="An abstract animated orbital sculpture">
    <div className="orbital-glow" />
    <div className="orbit orbit-one"><span /></div>
    <div className="orbit orbit-two"><span /></div>
    <div className="orbit orbit-three"><span /></div>
    <div className="core"><i /></div>
    <span className="orbit-label label-a">FORM / 001</span>
    <span className="orbit-label label-b">IN MOTION</span>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <main>
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="UNKNOWN home">UNKNOWN<span>®</span></Link>
      <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
        {departments.map((item) => <Link key={item.name} href={item.href} onClick={() => setMenuOpen(false)}>{item.name}</Link>)}
        <Link href="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      <span className="header-note">INDEPENDENT DIGITAL PLATFORM <span>—</span> EST. 2026</span>
    </header>

    <section className="hero">
      <div className="hero-meta"><span>AN OPEN INVITATION TO EXPLORE</span><span>VOL. 001&nbsp; / &nbsp;2026</span></div>
      <div className="hero-title-wrap">
        <h1>UNKNOWN<span className="registered">®</span></h1>
        <div className="hero-aside"><span className="aside-line" /><p>A space to discover,<br />interact, create<br />and experience.</p></div>
      </div>
      <div className="hero-bottom">
        <p className="hero-statement">NOT EVERYTHING<br />NEEDS TO BE KNOWN<span>.</span></p>
        <OrbitalMark />
        <a className="explore-link" href="#departments"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={18} /></a>
      </div>
      <span className="vertical-note">A DIGITAL SPACE FOR THE CURIOUS</span>
    </section>

    <section className="intro-strip">
      <span className="eyebrow">A DIFFERENT KIND OF SPACE</span>
      <p>Part archive. Part playground. Part creative experiment.<br /><em>Entirely open to interpretation.</em></p>
      <span className="strip-index">[ 001 — 004 ]</span>
    </section>

    <section className="departments" id="departments">
      <div className="section-heading"><div><span className="eyebrow">FOUR WAYS IN</span><h2>Explore the<br /><em>unfamiliar.</em></h2></div><span className="section-count">THE PLATFORM / 01—04</span></div>
      <div className="department-list">
        {departments.map((item) => <Link href={item.href} className="department-row" key={item.name}>
          <span className="department-number">{item.number}</span>
          <div className="department-name"><h3>{item.name}</h3><p>{item.descriptor}</p></div>
          <span className="department-index">{item.index}</span><ArrowUpRight className="department-arrow" />
        </Link>)}
      </div>
    </section>

    <section className="closing">
      <span className="eyebrow">THERE IS MORE OUT THERE.</span>
      <p>Stay curious<span>.</span></p>
      <span className="closing-mark">U<span>®</span></span>
    </section>

    <footer className="site-footer">
      <Link href="/" className="footer-logo">UNKNOWN®</Link>
      <span>AN INDEPENDENT DIGITAL PLATFORM</span>
      <div><Link href="/about">ABOUT</Link><a href="mailto:hello@unknown.studio">CONTACT</a></div>
      <span>© 2026 UNKNOWN. ALL RIGHTS RESERVED.</span>
    </footer>
  </main>;
}