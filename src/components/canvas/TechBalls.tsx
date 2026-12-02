import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Telefon uchun: barcha texnologiya sharlari BITTA 3D oynada.
 * Sharlar markazga tortiladi, bir-biriga urilib "suzib" yuradi,
 * barmoq tekkanda esa itarilib, qochib ketadi.
 */

type Tech = { name: string; icon: string };

const BALL_SEGMENTS = 32;

// Logotipni oq shar teksturasiga chizamiz (ikki tomonda ko'rinsin)
const makeBallTexture = (src: string) =>
  new Promise<THREE.Texture>((resolve) => {
    const W = 512;
    const H = 256;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d")!;

    const finish = () => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      resolve(tex);
    };

    ctx.fillStyle = "#f7f3fb";
    ctx.fillRect(0, 0, W, H);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const size = 96;
      const ratio = img.width / img.height || 1;
      const w = ratio >= 1 ? size : size * ratio;
      const h = ratio >= 1 ? size / ratio : size;
      // Shar atrofida 4 joyga — qaysi tomoni ko'rinsa ham logotip bor
      [W * 0.125, W * 0.375, W * 0.625, W * 0.875].forEach((cx) => {
        ctx.drawImage(img, cx - w / 2, H / 2 - h / 2, w, h);
      });
      finish();
    };
    img.onerror = finish;
    img.src = src;
  });

interface BallsProps {
  techs: Tech[];
  // Barmoq bosib turilganmi yoki yaqinda tekkanmi (qisqa tegish ham itaradi)
  pointer: React.MutableRefObject<{ down: boolean; tapAt: number }>;
}

const Balls = ({ techs, pointer: touch }: BallsProps) => {
  const { viewport, pointer } = useThree();
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const [textures, setTextures] = useState<THREE.Texture[]>([]);

  // Har bir shar uchun boshlang'ich holat
  const bodies = useMemo(
    () =>
      techs.map((_, i) => {
        // Tasodifiy joydan boshlanadi — simmetrik halqa bo'lib qotib qolmasin
        const angle = Math.random() * Math.PI * 2 + i;
        const r = 3 + Math.random() * 2.5;
        return {
          pos: new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, (Math.random() - 0.5) * 1.5),
          vel: new THREE.Vector3(),
          radius: 0.58 + Math.random() * 0.16,
          spin: new THREE.Vector3(
            (Math.random() - 0.5) * 0.6,
            0.12 + Math.random() * 0.2,
            (Math.random() - 0.5) * 0.3
          ),
          phase: Math.random() * Math.PI * 2,
        };
      }),
    [techs]
  );

  useEffect(() => {
    let alive = true;
    Promise.all(techs.map((t) => makeBallTexture(t.icon))).then((tx) => {
      if (alive) setTextures(tx);
      else tx.forEach((t) => t.dispose());
    });
    return () => {
      alive = false;
    };
  }, [techs]);

  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  const tmp = useMemo(() => new THREE.Vector3(), []);
  const finger = useMemo(() => new THREE.Vector3(), []);
  const relVel = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const t = state.clock.elapsedTime;
    const halfW = viewport.width / 2;
    const halfH = viewport.height / 2;
    finger.set(pointer.x * halfW, pointer.y * halfH, 0);

    bodies.forEach((b) => {
      // Markazga tortilish
      b.vel.addScaledVector(b.pos, -4 * dt);
      // Yengil "suzish"
      b.vel.x += Math.sin(t * 0.8 + b.phase) * 0.35 * dt;
      b.vel.y += Math.cos(t * 0.7 + b.phase) * 0.35 * dt;
      b.vel.z += -b.pos.z * 1.5 * dt;

      // Barmoq tekkan joydan qochish
      const recentTap = performance.now() - touch.current.tapAt < 450;
      if (touch.current.down || recentTap) {
        tmp.copy(b.pos).sub(finger);
        tmp.z = 0;
        const d = tmp.length();
        if (d < 1.8 && d > 0.001) {
          b.vel.addScaledVector(tmp.normalize(), (1.8 - d) * 45 * dt);
        }
      }

      b.vel.multiplyScalar(Math.pow(0.12, dt)); // ishqalanish
      b.pos.addScaledVector(b.vel, dt);

      // Ekran chegarasidan chiqmasin
      const mx = halfW - b.radius;
      const my = halfH - b.radius;
      if (Math.abs(b.pos.x) > mx) {
        b.pos.x = Math.sign(b.pos.x) * mx;
        b.vel.x *= -0.5;
      }
      if (Math.abs(b.pos.y) > my) {
        b.pos.y = Math.sign(b.pos.y) * my;
        b.vel.y *= -0.5;
      }
    });

    // Sharlar bir-biriga kirib ketmasin (oddiy to'qnashuv)
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const c = bodies[j];
        tmp.copy(c.pos).sub(a.pos);
        const dist = tmp.length();
        const min = a.radius + c.radius;
        if (dist < min && dist > 0.0001) {
          tmp.multiplyScalar(1 / dist);
          const push = (min - dist) / 2;
          a.pos.addScaledVector(tmp, -push);
          c.pos.addScaledVector(tmp, push);
          // Urilganda tezlikni almashtirish
          const rel = tmp.dot(relVel.copy(c.vel).sub(a.vel));
          if (rel < 0) {
            a.vel.addScaledVector(tmp, rel * 0.6);
            c.vel.addScaledVector(tmp, -rel * 0.6);
          }
        }
      }
    }

    bodies.forEach((b, i) => {
      const m = meshes.current[i];
      if (!m) return;
      m.position.copy(b.pos);
      m.rotation.x += b.spin.x * dt;
      m.rotation.y += b.spin.y * dt;
      m.rotation.z += b.spin.z * dt;
    });
  });

  return (
    <>
      {techs.map((tech, i) => (
        <mesh
          key={tech.name}
          ref={(el) => (meshes.current[i] = el)}
          position={bodies[i].pos}
          scale={bodies[i].radius}
        >
          <sphereGeometry args={[1, BALL_SEGMENTS, BALL_SEGMENTS]} />
          {/* key: tekstura kelganda material qaytadan yaratilsin */}
          <meshPhysicalMaterial
            key={textures[i] ? "tex" : "plain"}
            map={textures[i] ?? null}
            color={textures[i] ? "#ffffff" : "#f3eef8"}
            roughness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.15}
          />
        </mesh>
      ))}
    </>
  );
};

const TechBallsCanvas = ({ techs }: { techs: Tech[] }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ down: false, tapAt: 0 });
  const [inView, setInView] = useState(false);

  // Ekranda ko'rinmaganda chizishni to'xtatamiz (batareya tejaladi)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      rootMargin: "100px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="relative h-[420px] w-full" style={{ touchAction: "pan-y" }}>
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 11], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        onPointerDown={() => {
          pointer.current.down = true;
          pointer.current.tapAt = performance.now();
        }}
        onPointerUp={() => (pointer.current.down = false)}
        onPointerLeave={() => (pointer.current.down = false)}
        onPointerCancel={() => (pointer.current.down = false)}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 5, 6]} intensity={2.2} />
        <pointLight position={[-4, -3, 4]} intensity={30} color="#f272c8" />
        <pointLight position={[4, 2, 3]} intensity={25} color="#915eff" />
        <Balls techs={techs} pointer={pointer} />
      </Canvas>
    </div>
  );
};

export default TechBallsCanvas;
