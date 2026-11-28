"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, RotateCcw, Shuffle } from "lucide-react";

const experiments = [
  { id:"01", name:"PARTICLES", title:"A field that notices you", desc:"A cloud of points reorganises around your position.", hint:"Move your pointer through the field.", mode:"particles" },
  { id:"02", name:"ORBIT", title:"A system in balance", desc:"Bodies trace independent paths around a shared centre.", hint:"Move to tilt the system. Click to change its phase.", mode:"orbit" },
  { id:"03", name:"GRAVITY", title:"Give the field a centre", desc:"A moving attractor bends the paths of nearby forms.", hint:"Move or touch anywhere to move the attractor.", mode:"gravity" },
  { id:"04", name:"PERSPECTIVE", title:"Space is a point of view", desc:"A spatial grid converges towards a vanishing point.", hint:"Move to shift the vanishing point.", mode:"perspective" },
  { id:"05", name:"WAVEFORM", title:"Make a line move", desc:"Layered signals turn pointer position into a changing wave.", hint:"Move horizontally to change the signal.", mode:"waveform" },
  { id:"06", name:"LATTICE", title:"Order with room to move", desc:"A measured structure bends and releases around your touch.", hint:"Move across the grid to deform it.", mode:"lattice" },
];

type Point={x:number;y:number};
export default function Playground(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const stageRef=useRef<HTMLDivElement>(null);
  const pointer=useRef<Point>({x:.5,y:.5});
  const phase=useRef(0);
  const [active,setActive]=useState(0);
  const [strength,setStrength]=useState(65);
  const [speed,setSpeed]=useState(55);
  const [paused,setPaused]=useState(false);
  const [seed,setSeed]=useState(1);
  const [coordinates,setCoordinates]=useState("50 : 50");
  const current=experiments[active];

  const move=useCallback((event:React.PointerEvent<HTMLDivElement>)=>{
    const rect=event.currentTarget.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
    const y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
    pointer.current={x,y};setCoordinates(Math.round(x*100)+" : "+Math.round(y*100));
  },[]);

  useEffect(()=>{
    const canvas=canvasRef.current,stage=stageRef.current;
    if(!canvas||!stage)return;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    let frame=0,raf=0,w=0,h=0,dpr=1;
    const resize=()=>{
      const rect=stage.getBoundingClientRect();dpr=Math.min(window.devicePixelRatio||1,2);
      w=rect.width;h=rect.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const observer=new ResizeObserver(resize);observer.observe(stage);resize();
    const draw=()=>{
      raf=requestAnimationFrame(draw);
      if(paused){return;}
      frame+=.006+(speed/100)*.035;
      const px=pointer.current.x*w,py=pointer.current.y*h;
      const power=strength/100;
      ctx.clearRect(0,0,w,h);
      ctx.fillStyle="#e8e9e3";ctx.fillRect(0,0,w,h);
      ctx.strokeStyle="rgba(50,57,48,.10)";ctx.lineWidth=1;
      for(let x=0;x<w;x+=Math.max(28,w/18)){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
      for(let y=0;y<h;y+=Math.max(28,h/12)){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
      const dot=(x:number,y:number,r:number,fill="#252b25",alpha=1)=>{
        ctx.globalAlpha=alpha;ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
      };
      const line=(points:Point[],alpha=.55,width=1)=>{
        if(points.length<2)return;ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);
        for(let i=1;i<points.length;i++)ctx.lineTo(points[i].x,points[i].y);
        ctx.strokeStyle="rgba(37,43,37,"+alpha+")";ctx.lineWidth=width;ctx.stroke();
      };
      if(active===0||active===2){
        const total=active===0?180:95;
        for(let i=0;i<total;i++){
          const a=i*2.399963+seed*.37,base=active===0?Math.sqrt(i/total)*Math.min(w,h)*.46:Math.sqrt(i/total)*Math.min(w,h)*.43;
          let x=w/2+Math.cos(a+frame*.12)*base,y=h/2+Math.sin(a+frame*.12)*base;
          const dx=x-px,dy=y-py,dist=Math.sqrt(dx*dx+dy*dy)||1,reach=Math.min(1,Math.max(0,1-dist/(active===0?180:260)));
          const push=(active===0?1:-1)*reach*power*100;
          x+=dx/dist*push;y+=dy/dist*push;
          if(active===0){dot(x,y,i%13===0?3:1.6,i%9===0?"#8a9187":"#252b25",.45+reach*.5);}
          else{ctx.strokeStyle="rgba(37,43,37,"+(.2+reach*.65)+")";ctx.lineWidth=i%5===0?2:1;ctx.beginPath();ctx.arc(x,y,4+(i%8)*2+reach*power*18,0,Math.PI*2);ctx.stroke();}
        }
      }else if(active===1){
        const cx=w/2,cy=h/2,tilt=(pointer.current.x-.5)*.7;
        for(let ring=1;ring<=7;ring++){
          ctx.beginPath();ctx.ellipse(cx,cy,ring*Math.min(w,h)*.055,ring*Math.min(w,h)*.026,tilt+frame*.025,0,Math.PI*2);
          ctx.strokeStyle="rgba(37,43,37,"+(.18+ring*.055)+")";ctx.lineWidth=1;ctx.stroke();
          const a=frame*(.35+ring*.07)+ring*1.1;
          dot(cx+Math.cos(a)*ring*Math.min(w,h)*.055,cy+Math.sin(a)*ring*Math.min(w,h)*.026,3+ring*.35,ring%2?"#252b25":"#858d81");
        }
        dot(cx,cy,5);
      }else if(active===3){
        const vx=px,vy=py;
        for(let i=0;i<=18;i++){
          const x=i*w/18;line([{x,y:h},{x:vx+(x-vx)*.1,y:vy}],.36,.8);
        }
        for(let j=0;j<=14;j++){
          const t=j/14,yy=h-t*h*.92;ctx.beginPath();ctx.moveTo(0,yy);ctx.quadraticCurveTo(vx,vy+(yy-vy)*.18,w,yy);ctx.strokeStyle="rgba(37,43,37,"+(.12+t*.35)+")";ctx.stroke();
        }
        dot(vx,vy,4);
      }else if(active===4){
        for(let layer=0;layer<9;layer++){
          const pts:Point[]=[];for(let x=0;x<=w+4;x+=4){const t=x/w;const amp=(18+layer*9)*power;pts.push({x,y:h*.5+Math.sin(t* Math.PI*5+frame+layer*.45)*amp+Math.sin(t*Math.PI*2-frame*.7)*amp*.3+(layer-4)*15});}
          line(pts,.2+layer*.055,layer===4?2:1);
        }
        for(let i=0;i<28;i++){const x=(i/27)*w;const y=h*.5+Math.sin(i/27*Math.PI*5+frame)*55*power;dot(x,y,2);}
      }else{
        const cols=17,rows=13,spacing=Math.min(w/(cols+1),h/(rows+1));
        for(let row=0;row<rows;row++){const pts:Point[]=[];for(let col=0;col<cols;col++){const ox=(w-(cols-1)*spacing)/2+col*spacing,oy=(h-(rows-1)*spacing)/2+row*spacing,dx=ox-px,dy=oy-py,dist=Math.sqrt(dx*dx+dy*dy)||1,influence=Math.max(0,1-dist/220)*power;pts.push({x:ox+dx/dist*influence*42,y:oy+dy/dist*influence*42});}line(pts,.42,.8);}
        for(let col=0;col<cols;col++){const pts:Point[]=[];for(let row=0;row<rows;row++){const ox=(w-(cols-1)*spacing)/2+col*spacing,oy=(h-(rows-1)*spacing)/2+row*spacing,dx=ox-px,dy=oy-py,dist=Math.sqrt(dx*dx+dy*dy)||1,influence=Math.max(0,1-dist/220)*power;pts.push({x:ox+dx/dist*influence*42,y:oy+dy/dist*influence*42});}line(pts,.42,.8);}
        dot(px,py,3,"#252b25",.7);
      }
      ctx.beginPath();ctx.arc(px,py,35+power*35,0,Math.PI*2);ctx.strokeStyle="rgba(37,43,37,.18)";ctx.stroke();
    };
    draw();return()=>{cancelAnimationFrame(raf);observer.disconnect();};
  },[active,paused,seed,speed,strength]);

  const reset=()=>{pointer.current={x:.5,y:.5};setStrength(65);setSpeed(55);setPaused(false);setSeed(1);setCoordinates("50 : 50");};
  const choose=(index:number)=>{setActive(index);reset();};
  return <main className="playground-page">
    <header className="subpage-top"><Link href="/" className="wordmark">UNKNOWN®</Link><Link href="/">← BACK TO THE WORLD</Link></header>
    <section className="subpage-hero"><span className="eyebrow">02 / INTERACT — SIX LIVE SYSTEMS</span><h1>THE <em>PLAYGROUND.</em></h1><p>Not a gallery of animations. Six live systems you can influence, tune and reset. Every movement changes the field in real time.</p></section>
    <section className="playground-layout playground-v2-layout">
      <aside className="experiment-nav">{experiments.map((item,index)=><button key={item.id} onClick={()=>choose(index)} className={active===index?"experiment-choice selected":"experiment-choice"} aria-pressed={active===index}><span>{item.id}</span><strong>{item.name}</strong><small>{item.desc}</small></button>)}<div className="experiment-instructions"><span className="eyebrow">INPUT GUIDE</span><p>{current.hint}</p><p>POSITION / {coordinates}</p></div></aside>
      <div className="experiment-main">
        <div className="experiment-stage experiment-stage-v2" ref={stageRef} onPointerMove={move} onPointerDown={move}>
          <canvas ref={canvasRef} className="experiment-canvas" aria-label={current.name+" interactive generative experiment"} />
          <div className="stage-overlay"><span>LIVE SYSTEM / {current.id}</span><span>SEED / {String(seed).padStart(3,"0")}</span></div>
          <div className="stage-title"><span>FIELD STUDY / {current.name}</span><h2>{current.title}</h2><p>{current.desc}</p></div>
          <span className="stage-caption">MOVE / TOUCH / EXPLORE ↗</span>
        </div>
        <div className="playground-controls playground-controls-v2">
          <label>INTENSITY <strong>{strength}%</strong><input type="range" min="5" max="100" value={strength} onChange={e=>setStrength(Number(e.target.value))}/></label>
          <label>MOTION <strong>{speed}%</strong><input type="range" min="0" max="100" value={speed} onChange={e=>setSpeed(Number(e.target.value))}/></label>
          <button onClick={()=>setPaused(v=>!v)}>{paused?<Play size={13}/>:<Pause size={13}/>} {paused?"RESUME":"PAUSE"}</button>
          <button onClick={()=>setSeed(v=>v+1)}><Shuffle size={13}/> RESEED</button>
          <button onClick={reset}><RotateCcw size={13}/> RESET</button>
        </div>
      </div>
    </section>
    <footer className="subpage-footer">SIX SYSTEMS / ONE INPUT — YOURS.</footer>
  </main>;
}
