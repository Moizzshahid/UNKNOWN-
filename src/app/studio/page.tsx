"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download, Shuffle, RotateCcw, Copy, Check, ArrowLeft, Sparkles, Bookmark, History } from "lucide-react";

type Mode = "poster" | "pattern" | "palette" | "type";
const palettes = [
 ["#f2644b","#f6c85f","#f4f0e6","#263a4a","#9cb69b"],
 ["#d8e2dc","#ffe5d9","#ffcad4","#f4acb7","#9d8189"],
 ["#161925","#23395b","#406e8e","#8ea8c3","#cbf7ed"],
 ["#f7f3e8","#e6b89c","#ed9390","#8c5f66","#4b3f72"],
 ["#d9ed92","#b5e48c","#99d98c","#76c893","#52b69a"]
];
const modes: {id:Mode;label:string;desc:string}[]=[
 {id:"poster",label:"Poster maker",desc:"Build a typographic poster."},
 {id:"pattern",label:"Pattern lab",desc:"Generate a repeatable visual pattern."},
 {id:"palette",label:"Colour system",desc:"Explore and export colour palettes."},
 {id:"type",label:"Type specimen",desc:"Compose a bold type-led graphic."}
];
export default function Studio(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [mode,setMode]=useState<Mode>("poster");
 const [title,setTitle]=useState("MAKE\nSOMETHING\nMATTER.");
 const [subtitle,setSubtitle]=useState("AN EXERCISE IN CREATIVE FREEDOM");
 const [bg,setBg]=useState("#f2644b");
 const [ink,setInk]=useState("#171816");
 const [accent,setAccent]=useState("#f6c85f");
 const [density,setDensity]=useState(22);
 const [seed,setSeed]=useState(7);
 const [fontScale,setFontScale]=useState(1);
 const [format,setFormat]=useState("portrait");
 const [paletteIndex,setPaletteIndex]=useState(0);
 const [copied,setCopied]=useState(false);
 const [notice,setNotice]=useState("YOUR WORK STAYS IN THIS BROWSER");\n const [hasSaved,setHasSaved]=useState(false);
 useEffect(()=>{const requested=new URLSearchParams(window.location.search).get("tool");if(requested==="poster"||requested==="pattern"||requested==="palette"||requested==="type")setMode(requested)},[]);
 const draw=useCallback(()=>{
  const c=canvas.current;if(!c)return;const ctx=c.getContext("2d");if(!ctx)return;
  const W=format==="square"?900:format==="landscape"?1200:840,H=format==="square"?900:format==="landscape"?840:1120;
  c.width=W;c.height=H;ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  let s=seed>>>0;const rand=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  if(mode==="palette"){
   const colors=palettes[paletteIndex];ctx.fillStyle="#f4f0e6";ctx.fillRect(0,0,W,H);
   ctx.fillStyle="#171816";ctx.font="500 24px monospace";ctx.fillText("UNKNOWN® / COLOUR STUDY",55,70);
   const gap=12,top=150,barH=H-260;const barW=(W-110-gap*4)/5;
   colors.forEach((col,i)=>{const x=55+i*(barW+gap);ctx.fillStyle=col;ctx.fillRect(x,top,barW,barH);ctx.fillStyle="#171816";ctx.font="18px monospace";ctx.fillText(col.toUpperCase(),x,top+barH+38);});
   ctx.font="italic 54px Georgia";ctx.fillText("Colour with a point of view.",55,H-55);
  } else if(mode==="pattern"){
   ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
   for(let i=0;i<density*4;i++){const x=rand()*W,y=rand()*H,r=12+rand()*Math.min(W,H)*.09;ctx.save();ctx.translate(x,y);ctx.rotate(rand()*Math.PI*2);ctx.strokeStyle=i%4===0?accent:ink;ctx.globalAlpha=.25+rand()*.65;ctx.lineWidth=1+rand()*5;ctx.beginPath();if(i%3===0){ctx.rect(-r,-r,r*2,r*2)}else if(i%3===1){ctx.arc(0,0,r,0,Math.PI*2)}else{ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r);ctx.lineTo(0,r)}ctx.stroke();ctx.restore();}
  } else {
   ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
   ctx.fillStyle=accent;ctx.beginPath();ctx.arc(W*.78,H*.22,Math.min(W,H)*.16,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle=ink;ctx.globalAlpha=.28;ctx.lineWidth=2;
   for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(W*.72,H*.23,100+i*17,35+i*12,-.6,0,Math.PI*2);ctx.stroke()}ctx.globalAlpha=1;
   ctx.fillStyle=ink;ctx.font="500 20px monospace";ctx.fillText("UNKNOWN®     /     STUDIO 001",55,65);
   const lines=title.split("\n");const base=mode==="type"?Math.min(W,H)*.16:Math.min(W,H)*.12;
   ctx.font="900 "+Math.round(base*fontScale)+"px Arial";
   const lineH=base*1.05;const y=H*.48-(lines.length*lineH)/2;
   lines.forEach((line,i)=>{ctx.fillStyle=i===lines.length-1?accent:ink;ctx.fillText(line.toUpperCase(),55,y+i*lineH,W-100)});
   ctx.fillStyle=ink;ctx.font="500 17px monospace";ctx.fillText(subtitle.toUpperCase(),55,H-105);
   ctx.fillRect(55,H-80,W-110,2);ctx.font="14px monospace";ctx.fillText("A STUDY IN FORM, TYPE & EXPRESSION",55,H-45);ctx.textAlign="right";ctx.fillText("NO. "+String(seed).padStart(3,"0"),W-55,H-45);ctx.textAlign="left";
  }
 },[mode,title,subtitle,bg,ink,accent,density,seed,fontScale,format,paletteIndex]);
 useEffect(()=>{draw()},[draw]);
 const saveSetup=()=>{try{localStorage.setItem("unknown-studio-setup",JSON.stringify({mode,title,subtitle,bg,ink,accent,density,seed,fontScale,format,paletteIndex}));setHasSaved(true);setNotice("SETUP SAVED IN THIS BROWSER")}catch{setNotice("COULD NOT SAVE SETUP")}};\n const restoreSetup=()=>{try{const raw=localStorage.getItem("unknown-studio-setup");if(!raw){setNotice("NO SAVED SETUP YET");return}const v=JSON.parse(raw);if(v.mode)setMode(v.mode);if(v.title)setTitle(v.title);if(v.subtitle)setSubtitle(v.subtitle);if(v.bg)setBg(v.bg);if(v.ink)setInk(v.ink);if(v.accent)setAccent(v.accent);if(Number.isFinite(v.density))setDensity(v.density);if(Number.isFinite(v.seed))setSeed(v.seed);if(Number.isFinite(v.fontScale))setFontScale(v.fontScale);if(v.format)setFormat(v.format);if(Number.isFinite(v.paletteIndex))setPaletteIndex(v.paletteIndex);setNotice("SAVED SETUP RESTORED")}catch{setNotice("SAVED SETUP COULD NOT BE READ")}};\n const download=()=>{const c=canvas.current;if(!c)return;const a=document.createElement("a");a.download="unknown-studio-"+mode+".png";a.href=c.toDataURL("image/png");a.click();setNotice("PNG EXPORTED — READY TO USE")};
 const randomize=()=>{setSeed(s=>s+1);setPaletteIndex(p=>(p+1)%palettes.length);setNotice("NEW VARIATION GENERATED")};
 const copyPalette=async()=>{const value=palettes[paletteIndex].join(", ");try{await navigator.clipboard.writeText(value);setCopied(true);setTimeout(()=>setCopied(false),1500)}catch{setNotice(value)}};
 return <main className="studio-app">
  <header className="studio-bar"><Link href="/" className="studio-brand"><span>U®</span> UNKNOWN <i>/ STUDIO</i></Link><div className="studio-bar-right"><span><b/> LOCAL WORKSPACE</span><Link href="/">EXIT STUDIO <ArrowLeft size={13}/></Link></div></header>
  <div className="studio-heading"><div><span className="eyebrow">CREATIVE TOOLS / VERSION 01</span><h1>Make it <em>yours.</em></h1><p>A small toolkit for visual ideas. Experiment, adjust, and export — no account, no upload, no subscription.</p></div><div className="studio-counter">WORKSPACE<br/><strong>001—004</strong></div></div>
  <div className="studio-shell">
   <aside className="studio-sidebar"><span className="eyebrow">YOUR WORKBENCH</span>{modes.map((m,i)=><button key={m.id} className={mode===m.id?"studio-mode active":"studio-mode"} onClick={()=>setMode(m.id)}><span>0{i+1}</span><div><strong>{m.label}</strong><small>{m.desc}</small></div><b>↗</b></button>)}<div className="studio-sidebar-note"><Sparkles size={15}/><p>Start with a preset. Make a few changes. See what happens.</p></div></aside>
   <section className="studio-main">
    <div className="studio-toolbar"><span>{modes.find(m=>m.id===mode)?.label.toUpperCase()} <i>/ LIVE PREVIEW</i></span><div><button onClick={randomize}><Shuffle size={14}/> VARIATE</button><button onClick={saveSetup}><Bookmark size={14}/> SAVE SETUP</button><button onClick={restoreSetup}><History size={14}/> RESTORE</button><button onClick={()=>{setSeed(7);setDensity(22);setFontScale(1);setBg("#f2644b");setInk("#171816");setAccent("#f6c85f");setPaletteIndex(0);setNotice("SETTINGS RESET")}}><RotateCcw size={14}/> RESET</button></div></div>
    <div className="studio-preview"><canvas ref={canvas}/><div className="preview-label">LIVE CANVAS <span>{format.toUpperCase()} / PNG</span></div></div>
    <div className="studio-status"><span><i/> {notice}</span><span>CHANGES RENDER IN REAL TIME</span></div>
   </section>
   <aside className="studio-inspector"><span className="eyebrow">ADJUSTMENTS</span>
    {mode!=="palette"&&<><label className="control-label">CANVAS FORMAT<select value={format} onChange={e=>setFormat(e.target.value)}><option value="portrait">Portrait / 840 × 1120</option><option value="square">Square / 900 × 900</option><option value="landscape">Landscape / 1200 × 840</option></select></label><div className="control-colors"><span>COLOUR PAIRING</span><div>{[["#f2644b","#171816","#f6c85f"],["#d9ed92","#23395b","#f4f0e6"],["#c4ade8","#2a2338","#ffb29e"],["#a8c4e3","#1d3046","#f6c85f"],["#f4f0e6","#171816","#8b9b79"]].map((p,i)=><button key={i} aria-label={"Colour set "+(i+1)} onClick={()=>{setBg(p[0]);setInk(p[1]);setAccent(p[2])}}>{p.map(c=><i key={c} style={{background:c}}/>)}</button>)}</div></div></>}
    {(mode==="poster"||mode==="type")&&<><label className="control-label">YOUR HEADLINE<textarea value={title} onChange={e=>setTitle(e.target.value)} rows={3}/></label><label className="control-label">SMALL PRINT<input value={subtitle} onChange={e=>setSubtitle(e.target.value)}/></label><label className="control-label">TYPE SCALE <strong>{fontScale.toFixed(1)}×</strong><input type="range" min=".65" max="1.4" step=".05" value={fontScale} onChange={e=>setFontScale(Number(e.target.value))}/></label></>}
    {mode==="pattern"&&<label className="control-label">PATTERN DENSITY <strong>{density}</strong><input type="range" min="5" max="60" value={density} onChange={e=>setDensity(Number(e.target.value))}/></label>}
    {mode==="palette"&&<><div className="palette-swatches">{palettes[paletteIndex].map(c=><div key={c}><i style={{background:c}}/><span>{c}</span></div>)}</div><button className="inspector-action" onClick={randomize}><Shuffle size={14}/> GENERATE PALETTE</button><button className="inspector-action" onClick={copyPalette}>{copied?<Check size={14}/>:<Copy size={14}/>} {copied?"COPIED":"COPY HEX VALUES"}</button></>}
    <div className="inspector-bottom"><p>Everything runs locally in your browser. Your work is not uploaded.</p><button className="export-action" onClick={download}><Download size={15}/> EXPORT PNG</button></div>
   </aside>
  </div>
  <footer className="studio-footer"><span>UNKNOWN® / CREATIVE WORKSPACE</span><span>BUILT FOR MAKING, NOT SCROLLING.</span><span>NO ACCOUNT REQUIRED</span></footer>
 </main>
}
