"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Pause, Play, RotateCcw, Shuffle } from "lucide-react";

const experiments = [
  { id: "01", name: "PARTICLES", title: "A field that notices you", desc: "A cloud of points shifts around your presence. Move slowly and watch the field reorganise.", hint: "Move your pointer or finger through the field.", mode: "particles" },
  { id: "02", name: "ORBIT", title: "A system in balance", desc: "Several bodies trace independent paths around a shared centre. Change the speed and tilt the system.", hint: "Move to tilt the plane. Tap the stage to pulse the centre.", mode: "orbit" },
  { id: "03", name: "GRAVITY", title: "Give the field a centre", desc: "A set of forms responds to a moving attractor. Each position redraws the relationships.", hint: "Tap or click anywhere to move the attractor.", mode: "gravity" },
  { id: "04", name: "PERSPECTIVE", title: "Space is a point of view", desc: "A constructed grid bends towards your position. The geometry changes as your viewpoint shifts.", hint: "Move around the stage to shift the vanishing point.", mode: "perspective" },
  { id: "05", name: "WAVEFORM", title: "Make a line move", desc: "Layered signals respond to your position and intensity. A quiet gesture can reshape the whole surface.", hint: "Move horizontally to change the wave phase.", mode: "waveform" },
  { id: "06", name: "LATTICE", title: "Order with room to move", desc: "A measured structure loosens near the pointer. Watch a rigid system become fluid.", hint: "Move across the grid to deform its geometry.", mode: "lattice" },
];

export default function Playground() {
  const [active, setActive] = useState(0);
  const [point, setPoint] = useState({ x: 50, y: 50 });
  const [strength, setStrength] = useState(55);
  const [speed, setSpeed] = useState(55);
  const [paused, setPaused] = useState(false);
  const [seed, setSeed] = useState(0);
  const current = experiments[active];
  const marks = useMemo(() => Array.from({ length: active === 0 ? 72 : active === 1 ? 9 : active === 2 ? 42 : active === 3 ? 16 : active === 4 ? 48 : 64 }, (_, i) => i), [active, seed]);
  const reset = () => { setPoint({ x: 50, y: 50 }); setStrength(55); setSpeed(55); setPaused(false); setSeed(0); };
  const changeExperiment = (index: number) => { setActive(index); reset(); };
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPoint({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
  };

  return (
    <main className="playground-page">
      <header className="subpage-top"><Link href="/" className="wordmark">UNKNOWN®</Link><Link href="/">← BACK TO THE WORLD</Link></header>
      <section className="subpage-hero">
        <span className="eyebrow">02 / INTERACT — SIX OPEN EXPERIMENTS</span>
        <h1>THE <em>PLAYGROUND.</em></h1>
        <p>Six small worlds. Six sets of rules. Change the conditions and see what the system does with them.</p>
      </section>
      <section className="playground-layout playground-layout-rich playground-v2-layout">
        <aside className="experiment-nav">
          {experiments.map((item, index) => (
            <button key={item.id} onClick={() => changeExperiment(index)} className={active === index ? "experiment-choice selected" : "experiment-choice"} aria-pressed={active === index}>
              <span>{item.id}</span><strong>{item.name}</strong><small>{item.desc}</small>
            </button>
          ))}
          <div className="experiment-instructions"><span className="eyebrow">HOW TO INTERACT</span><p>{current.hint}</p></div>
        </aside>
        <div className="experiment-main">
          <div className={"experiment-stage experiment-stage-v2" + (paused ? " is-paused" : "")} onPointerMove={move} onPointerDown={event => { if (active === 2 || active === 1) move(event); setSeed(value => value + 1); }} style={{ "--x": point.x + "%", "--y": point.y + "%", "--strength": strength + "%", "--speed": (1.7 - speed / 100 * 1.45) + "s", "--seed": seed } as React.CSSProperties}>
            <div className={"play-field play-field-v2 field-" + active}>
              {marks.map(i => {
                const angle = (i / marks.length) * Math.PI * 2;
                const radial = 12 + ((i * 37) % 39);
                const left = active === 0 ? 50 + Math.cos(angle * 2.7) * radial : active === 1 ? 50 + Math.cos(angle) * (18 + (i % 3) * 10) : active === 2 ? 50 + Math.cos(angle * 1.7) * radial : active === 3 ? 8 + (i % 4) * 28 : active === 4 ? 3 + (i / marks.length) * 94 : 8 + (i % 8) * 12;
                const top = active === 0 ? 50 + Math.sin(angle * 2.7) * radial : active === 1 ? 50 + Math.sin(angle) * (18 + (i % 3) * 10) : active === 2 ? 50 + Math.sin(angle * 1.7) * radial : active === 3 ? 12 + Math.floor(i / 4) * 24 : active === 4 ? 50 + Math.sin(i * 0.42) * 31 : 8 + Math.floor(i / 8) * 12;
                return <i key={i} style={{ "--i": i, "--total": marks.length, "--left": left + "%", "--top": top + "%", "--angle": (i * 37) + "deg" } as React.CSSProperties} />;
              })}
              <span className="field-focus" />
            </div>
            <div className="stage-overlay"><span>EXPERIMENT / {current.id}</span><span>INPUT&nbsp; {Math.round(point.x)} : {Math.round(point.y)}</span></div>
            <div className="stage-title"><span>LIVE STUDY / {String(seed).padStart(3, "0")}</span><h2>{current.title}</h2><p>{current.desc}</p></div>
            <span className="stage-caption">{current.hint.toUpperCase()} ↗</span>
          </div>
          <div className="playground-controls playground-controls-v2">
            <label>INTENSITY <strong>{strength}%</strong><input type="range" min="10" max="100" value={strength} onChange={e => setStrength(Number(e.target.value))} /></label>
            <label>MOTION <strong>{speed}%</strong><input type="range" min="0" max="100" value={speed} onChange={e => setSpeed(Number(e.target.value))} /></label>
            <button onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} /> : <Pause size={13} />}{paused ? "RESUME" : "PAUSE"}</button>
            <button onClick={() => setSeed(value => value + 1)}><Shuffle size={13} /> NEW FIELD</button>
            <button onClick={reset}><RotateCcw size={13} /> RESET</button>
          </div>
        </div>
      </section>
      <footer className="subpage-footer">EXPERIMENTS / 001—006 <span>MOVE SLOWLY. NOTICE MORE.</span></footer>
    </main>
  );
}
