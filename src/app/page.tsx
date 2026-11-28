"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Menu, X, MoveUpRight } from "lucide-react";

const departments = [
  { n:"01", title:"THE ARCHIVE", verb:"LOOK CLOSER", desc:"A living index of ideas, visual culture and things that deserve a second look.", href:"/archive", tone:"coral", art:"archive-art" },
  { n:"02", title:"PLAYGROUND", verb:"BREAK THE RULES", desc:"Interactive studies in movement, matter, perspective and digital play.", href:"/playground", tone:"blue", art:"play-art" },
  { n:"03", title:"THE LAB", verb:"MAKE A MARK", desc:"Generative systems for turning curiosity into visual form.", href:"/lab", tone:"lime", art:"lab-art" },
  { n:"04", title:"THE UNKNOWN", verb:"GO FURTHER", desc:"Unexpected narratives, strange paths and experiences without a map.", href:"/unknown", tone:"violet", art:"unknown-art" }
];

function OrbitalArtwork() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el=ref.current; if(!el) return;
    const move=(e:PointerEvent)=>{const r=el.getBoundingClientRect();el.style.setProperty("--mx",String((e.clientX-r.left)/r.width-.5));el.style.setProperty("--my",String((e.clientY-r.top)/r.height-.5));};
    const reset=()=>{el.style.setProperty("--mx","0");el.style.setProperty("--my","0");};
    el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);
    return()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);};
  },[]);
  return <div className="hero-artwork" ref={ref} aria-label="Abstract interactive sculptural artwork">
    <div className="art-noise"/><div className="art-disc disc-back"/><div className="art-disc disc-front"/>
    <div className="art-ribbon ribbon-a"/><div className="art-ribbon ribbon-b"/><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
    <div className="art-sphere"><span/></div><span className="art-index">OBJECT STUDY<br/>NO. 001 / 026</span><span className="art-coordinate">51°30&apos;26.4&quot;N<br/>00°07&apos;39.0&quot;W</span>
  </div>;
}

export default function Home(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [active,setActive]=useState(0);
 return <main className="home-v2">
  <header className="site-header v2-header">
   <Link href="/" className="wordmark">UNKNOWN<span>®</span></Link>
   <nav className={menuOpen?"main-nav nav-open":"main-nav"}>{departments.map(d=><Link key={d.n} href={d.href} onClick={()=>setMenuOpen(false)}>{d.title.replace("THE ","")}</Link>)}<Link href="/about">INFO</Link></nav>
   <span className="header-status"><i/> INDEPENDENT BY NATURE</span>
   <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
  </header>

  <section className="hero-v2">
   <div className="hero-topline"><span>AN EXPERIMENT IN CURIOSITY</span><span>ISSUE 001 <b>—</b> 2026</span></div>
   <div className="hero-v2-title"><p className="hero-kicker">WELCOME TO THE<br/>UNFAMILIAR.</p><h1>UN<br/><span>KNOWN</span><sup>®</sup></h1></div>
   <div className="hero-v2-stage"><OrbitalArtwork/><div className="hero-side-copy"><span className="side-rule"/> <p>A digital space for<br/>the curious-minded.</p><Link href="#departments">EXPLORE THE PLATFORM <ArrowDown size={14}/></Link></div></div>
   <div className="hero-footline"><span>DISCOVER SOMETHING DIFFERENT</span><span>SCROLL TO WANDER ↓</span><span>EST. MMXXVI</span></div>
  </section>

  <section className="manifesto">
   <div className="manifesto-label"><span className="eyebrow">A NOTE FROM THE OTHER SIDE</span><span className="manifesto-star">✳</span></div>
   <div className="manifesto-copy"><h2>THE INTERNET<br/>IS A <em>BIG</em> PLACE.<br/>LET’S MAKE IT<br/><span>FEEL SMALLER.</span></h2><p>Not another feed. Not another productivity tool. Just a place to follow a thought, test an idea, and stumble into something you didn’t know you were looking for.</p></div>
   <span className="manifesto-number">[ 001 — 004 ]</span>
  </section>

  <section className="departments-v2" id="departments">
   <div className="section-intro"><div><span className="eyebrow">FOUR DOORS. NO WRONG TURN.</span><h2>Choose your<br/><em>own direction.</em></h2></div><span className="section-side-note">THE PLATFORM<br/>A FIELD GUIDE TO THE UNEXPECTED</span></div>
   <div className="department-cards">{departments.map((d,i)=><Link href={d.href} className={"department-card "+d.tone} key={d.n} onMouseEnter={()=>setActive(i)}>
    <div className="card-top"><span>{d.n} / 04</span><span>{d.verb}</span></div>
    <div className={"card-art "+d.art}><i/><b/><span/></div>
    <div className="card-bottom"><div><h3>{d.title}</h3><p>{d.desc}</p></div><span className="card-arrow"><ArrowUpRight size={21}/></span></div>
   </Link>)}</div>
   <div className="department-progress"><span>YOU ARE EXPLORING</span><div>{departments.map((d,i)=><i key={d.n} className={active===i?"active":""}/>)}</div><span>0{active+1} / 04</span></div>
  </section>

  <section className="feature-section">
   <div className="feature-heading"><span className="eyebrow">A FEW THINGS TO TRY</span><span className="feature-index">SELECTED EXPERIENCES / 2026</span></div>
   <div className="feature-grid">
    <Link href="/playground" className="feature-large"><div className="feature-visual feature-visual-one"><div className="feature-rings"/><div className="feature-sphere"/></div><div className="feature-caption"><div><span>INTERACTIVE STUDY / 001</span><h3>Motion has<br/><em>a memory.</em></h3></div><MoveUpRight/></div></Link>
    <Link href="/lab" className="feature-small"><div className="feature-visual feature-visual-two"><div className="type-art">Aa<span>↗</span></div><div className="type-lines"/></div><div className="feature-caption"><div><span>GENERATIVE TOOL / 001</span><h3>Make a little<br/>beautiful noise.</h3></div><MoveUpRight/></div></Link>
   </div>
  </section>

  <section className="interlude"><div className="interlude-orbit"><i/><b/><span/></div><span className="eyebrow">NO ALGORITHM. NO AGENDA.</span><p>Curiosity is<br/><em>the whole point.</em></p><span className="interlude-foot">TAKE THE LONG WAY AROUND ↗</span></section>

  <section className="closing-v2"><span className="eyebrow">YOU MADE IT THIS FAR.</span><h2>GOOD.<br/><em>KEEP GOING.</em></h2><Link href="/unknown">STEP INTO THE UNKNOWN <ArrowUpRight size={16}/></Link><div className="closing-stamp">U<span>®</span></div></section>
  <footer className="footer-v2"><div className="footer-main"><Link href="/" className="footer-wordmark">UNKNOWN<sup>®</sup></Link><p>A small corner of the internet<br/>for the endlessly curious.</p><div className="footer-links"><Link href="/archive">ARCHIVE</Link><Link href="/playground">PLAYGROUND</Link><Link href="/lab">THE LAB</Link><Link href="/unknown">THE UNKNOWN</Link><Link href="/about">ABOUT</Link></div></div><div className="footer-bottom"><span>© 2026 UNKNOWN®</span><span>INDEPENDENT DIGITAL PLATFORM</span><a href="mailto:hello@unknown.studio">SAY HELLO ↗</a><span>MADE FOR THE CURIOUS.</span></div></footer>
 </main>;
}
