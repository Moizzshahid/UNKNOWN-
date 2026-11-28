"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import * as THREE from "three";

type ArtifactProps = { variant: number; pulse: number };

function Artifact({ variant, pulse }: ArtifactProps) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const frame = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current || !core.current || !frame.current) return;

    group.current.rotation.y += delta * (0.1 + variant * 0.025);
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.25,
      0.035
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.2,
      0.035
    );
    frame.current.rotation.x = THREE.MathUtils.lerp(
      frame.current.rotation.x,
      state.pointer.y * 0.12,
      0.025
    );
    frame.current.rotation.y = THREE.MathUtils.lerp(
      frame.current.rotation.y,
      -state.pointer.x * 0.16,
      0.025
    );

    const scale = 1 + pulse * 0.045;
    core.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.09);
  });

  return (
    <group ref={group}>
      <group ref={frame}>
        <mesh ref={core} rotation={[0.2, 0.2, 0.1]}>
          <octahedronGeometry args={[1.12, variant === 1 ? 1 : 2]} />
          <meshStandardMaterial
            color="#e5e6df"
            roughness={variant === 2 ? 0.68 : 0.28}
            metalness={variant === 2 ? 0.12 : 0.7}
            flatShading
          />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0.3, 0]}>
          <boxGeometry args={[2.25, 2.25, 2.25]} />
          <meshStandardMaterial color="#9da39a" wireframe transparent opacity={0.48} />
        </mesh>
        <mesh rotation={[0.2, 0.7, 0.35]}>
          <torusGeometry args={[1.68, 0.012, 8, 180]} />
          <meshStandardMaterial color="#f0f0e9" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh rotation={[1.2, 0.1, 0.7]}>
          <torusGeometry args={[1.95, 0.008, 8, 180]} />
          <meshStandardMaterial color="#727970" metalness={0.4} roughness={0.45} />
        </mesh>
        {Array.from({ length: 12 }, (_, index) => (
          <mesh
            key={index}
            position={[
              Math.cos((index * Math.PI) / 6) * 2.2,
              Math.sin((index * Math.PI) / 6) * 2.2,
              Math.sin(index * 0.9) * 0.35,
            ]}
          >
            <boxGeometry args={[0.045, 0.045, 0.045]} />
            <meshStandardMaterial
              color="#f4f3ed"
              emissive="#d5d8d0"
              emissiveIntensity={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Scene({ variant, pulse }: ArtifactProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.7], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={["#171a18"]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#c5ccc0" />
      <pointLight position={[3, 1, -3]} intensity={1.1} color="#aeb4ab" />
      <Artifact variant={variant} pulse={pulse} />
    </Canvas>
  );
}

const fragments = [
  {
    eyebrow: "A STUDY IN PRESENCE",
    title: "You are here.",
    copy: "The world does not always need a map. Sometimes it begins with a shape, a movement, a moment of attention.",
    action: "MOVE CLOSER",
  },
  {
    eyebrow: "A STUDY IN CHANGE",
    title: "Nothing stays still.",
    copy: "Look again. The same object changes with every angle, every pause, every small decision to keep exploring.",
    action: "CHANGE THE VIEW",
  },
  {
    eyebrow: "A STUDY IN POSSIBILITY",
    title: "There is more.",
    copy: "Not every discovery needs an explanation. Some are simply invitations to look beyond the familiar.",
    action: "CONTINUE",
  },
];

export default function TheUnknown() {
  const [step, setStep] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [experience, setExperience] = useState(0);
  const [signal, setSignal] = useState(0);
  const fragment = fragments[step];
  const selectFragment = (index: number) => { setStep(index); setPulse(0); };

  return (
    <main className="unknown-experience-page">
      <header className="unknown-experience-header">
        <Link href="/" className="wordmark">UNKNOWN®</Link>
        <span>04 / EXPERIENCE — TWO INTERACTIVE WORLDS</span>
        <Link href="/">EXIT EXPERIENCE <ArrowUpRight size={13} /></Link>
      </header>
      <section className="unknown-scene">
        <div className="scene-grain" />
        <div className="unknown-experience-switch">
          <button className={experience === 0 ? "active" : ""} onClick={() => setExperience(0)}>01 / FORM STUDY</button>
          <button className={experience === 1 ? "active" : ""} onClick={() => setExperience(1)}>02 / SIGNAL GARDEN</button>
        </div>
        {experience === 0 ? (
          <div className="scene-object" onPointerMove={() => setPulse(1)}>
            <Suspense fallback={<div className="scene-fallback" />}>
              <Scene variant={step} pulse={pulse} />
            </Suspense>
            <button className="scene-interact" onClick={() => setPulse(value => value >= 5 ? 0 : value + 1)} aria-label="Change the structure">
              CHANGE THE STRUCTURE <span>↗</span>
            </button>
          </div>
        ) : (
          <div className="signal-garden" onPointerMove={event => {
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--sx", ((event.clientX - rect.left) / rect.width * 100) + "%");
            event.currentTarget.style.setProperty("--sy", ((event.clientY - rect.top) / rect.height * 100) + "%");
          }} onClick={() => setSignal(value => value + 1)}>
            <div className="signal-grid">
              {Array.from({ length: 96 }, (_, index) => (
                <i key={index} style={{ "--i": index, "--x": (8 + (index % 12) * 7.6) + "%", "--y": (10 + Math.floor(index / 12) * 11.5) + "%" } as React.CSSProperties} />
              ))}
            </div>
            <span className="signal-label">FIELD RESPONSE / {String(signal).padStart(3, "0")}</span>
            <span className="signal-hint">MOVE TO DISTURB / CLICK TO RESEED</span>
          </div>
        )}
        <div className="scene-copy">
          <span className="eyebrow">{experience === 0 ? fragment.eyebrow : "A STUDY IN SIGNAL / RESPONSIVE FIELD"}</span>
          <h1 key={experience + "-" + step}>{experience === 0 ? fragment.title : "A signal finds its shape."}</h1>
          <p>{experience === 0 ? fragment.copy : "A living field of points responds to your position. Move through the space, disturb its rhythm and create a new pattern with every gesture."}</p>
          <button className="scene-next" onClick={() => experience === 0 ? selectFragment((step + 1) % fragments.length) : setSignal(value => value + 1)}>
            {experience === 0 ? fragment.action : "RESEED THE FIELD"} <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="scene-index">
          <span>{experience === 0 ? "FRAGMENT " + String(step + 1).padStart(2, "0") + " / 03" : "SIGNAL FIELD / " + String(signal).padStart(3, "0")}</span>
          {experience === 0 && <div>{fragments.map((item, index) => (
            <button key={item.title} aria-label={"Go to fragment " + (index + 1)} aria-current={step === index ? "step" : undefined} className={step === index ? "active" : ""} onClick={() => selectFragment(index)} />
          ))}</div>}
        </div>
      </section>
      <footer className="unknown-experience-footer">
        <Link href="/playground"><ArrowLeft size={13} /> BACK TO PLAYGROUND</Link>
        <span>TAKE YOUR TIME / THERE IS NO WRONG WAY THROUGH.</span>
        <Link href="/archive">VISIT THE ARCHIVE ↗</Link>
      </footer>
    </main>
  );
}
