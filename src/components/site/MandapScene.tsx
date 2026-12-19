import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const IVORY = "#f4ecdc";
const GOLD = "#c9a45c";
const FLOWERS = ["#fbf5ea", "#f3cfc6", "#e8a23a", "#fff9f0", "#d9862a", "#f6dfb0"];
const MARIGOLD = ["#e8a23a", "#d9862a", "#f0b54a"];
const POST = 1.6; // half-width between the four pillars
const TOP = 3.7; // height of the canopy frame

type Bloom = { p: [number, number, number]; s: number; c: string };

/** Small seeded generator so the arrangement is identical on every visit. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(list: string[], r: number): string {
  return list[Math.floor(r * list.length)] ?? "#ffffff";
}

function buildFlowers(): { blooms: Bloom[]; petals: Bloom[] } {
  const rand = seeded(7);
  const blooms: Bloom[] = [];
  const corners: [number, number][] = [
    [POST, POST],
    [-POST, POST],
    [POST, -POST],
    [-POST, -POST],
  ];

  for (const [x, z] of corners) {
    // Garland spiralling up each pillar
    for (let i = 0; i < 110; i++) {
      const t = i / 109;
      const angle = t * Math.PI * 7;
      blooms.push({
        p: [x + Math.cos(angle) * 0.19, 0.45 + t * (TOP - 0.55), z + Math.sin(angle) * 0.19],
        s: 0.085 + rand() * 0.06,
        c: pick(FLOWERS, rand()),
      });
    }
    // Arrangement at the foot of each pillar
    for (let i = 0; i < 26; i++) {
      const angle = rand() * Math.PI * 2;
      const radius = rand() * 0.42;
      blooms.push({
        p: [x + Math.cos(angle) * radius, 0.4 + rand() * 0.38, z + Math.sin(angle) * radius],
        s: 0.11 + rand() * 0.1,
        c: pick(FLOWERS, rand()),
      });
    }
  }

  // Floral border along the four top beams, and marigold strings hanging beneath
  const sides: [number, number, boolean][] = [
    [0, POST, true],
    [0, -POST, true],
    [POST, 0, false],
    [-POST, 0, false],
  ];
  for (const [sx, sz, alongX] of sides) {
    for (let i = 0; i < 80; i++) {
      const along = -POST - 0.15 + (i / 79) * (POST * 2 + 0.3);
      const jitter = (rand() - 0.5) * 0.22;
      blooms.push({
        p: alongX
          ? [along, TOP + (rand() - 0.4) * 0.3, sz + jitter]
          : [sx + jitter, TOP + (rand() - 0.4) * 0.3, along],
        s: 0.12 + rand() * 0.1,
        c: pick(FLOWERS, rand()),
      });
    }
    for (let k = -3; k <= 3; k++) {
      const along = k * 0.42;
      const beads = 5 + Math.abs(k) * 4;
      for (let b = 0; b < beads; b++) {
        blooms.push({
          p: alongX ? [along, TOP - 0.2 - b * 0.105, sz] : [sx, TOP - 0.2 - b * 0.105, along],
          s: 0.052,
          c: b === beads - 1 ? "#fff9f0" : pick(MARIGOLD, rand()),
        });
      }
    }
  }

  // Petal aisle leading up to the mandap
  const petals: Bloom[] = [];
  for (let i = 0; i < 220; i++) {
    petals.push({
      p: [(rand() - 0.5) * 1.3, 0.03 + rand() * 0.02, 2.9 + rand() * 5.2],
      s: 0.05 + rand() * 0.05,
      c: pick(["#f3cfc6", "#fbf5ea", "#e8a23a", "#c9566a"], rand()),
    });
  }
  return { blooms, petals };
}

function Blooms({ items, flat = false }: { items: Bloom[]; flat?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    items.forEach((bloom, i) => {
      dummy.position.set(bloom.p[0], bloom.p[1], bloom.p[2]);
      const size = flat ? bloom.s : bloom.s * 0.68;
      dummy.scale.set(size, flat ? size * 0.18 : size, size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.set(bloom.c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [items, flat]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} frustumCulled={false}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial roughness={0.8} metalness={0} />
    </instancedMesh>
  );
}

function FallingPetals() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(() => {
    const rand = seeded(21);
    return Array.from({ length: 36 }, () => ({
      x: (rand() - 0.5) * 9,
      z: (rand() - 0.5) * 9,
      offset: rand() * 7,
      speed: 0.25 + rand() * 0.3,
      sway: rand() * Math.PI * 2,
    }));
  }, []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    seeds.forEach((seed, i) => {
      const fall = (t * seed.speed + seed.offset) % 7;
      dummy.position.set(
        seed.x + Math.sin(t * 0.6 + seed.sway) * 0.35,
        6.5 - fall,
        seed.z + Math.cos(t * 0.5 + seed.sway) * 0.35,
      );
      dummy.rotation.set(t * 0.8 + seed.sway, t * 0.5, seed.sway);
      dummy.scale.set(0.07, 0.012, 0.05);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, seeds.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial color="#f3cfc6" roughness={0.7} />
    </instancedMesh>
  );
}

function Lawn() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(256, 256, 20, 256, 256, 256);
      g.addColorStop(0, "rgba(74,120,82,1)");
      g.addColorStop(0.45, "rgba(40,82,62,0.95)");
      g.addColorStop(0.8, "rgba(22,52,42,0.5)");
      g.addColorStop(1, "rgba(18,44,36,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 512);
      // Mown-grass speckle so the lawn does not read as a flat disc
      const rand = seeded(3);
      for (let i = 0; i < 5000; i++) {
        ctx.fillStyle = `rgba(${150 + rand() * 60},${190 + rand() * 50},${120 + rand() * 40},${rand() * 0.07})`;
        ctx.fillRect(rand() * 512, rand() * 512, 1.5, 3);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh rotation-x={-Math.PI / 2} position-y={0}>
      <circleGeometry args={[13, 64]} />
      <meshStandardMaterial map={texture} transparent roughness={1} depthWrite={false} />
    </mesh>
  );
}

function Flame() {
  const light = useRef<THREE.PointLight>(null);
  const flame = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const flicker = 1 + Math.sin(t * 11) * 0.08 + Math.sin(t * 23) * 0.05;
    if (light.current) light.current.intensity = 9 * flicker;
    if (flame.current) flame.current.scale.set(1, flicker * 1.1, 1);
  });
  return (
    <group position={[0, 0.62, 0]}>
      <mesh position-y={-0.08}>
        <boxGeometry args={[0.6, 0.2, 0.6]} />
        <meshStandardMaterial color="#a8793a" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh ref={flame} position-y={0.2}>
        <coneGeometry args={[0.11, 0.36, 12]} />
        <meshBasicMaterial color="#ffb649" toneMapped={false} />
      </mesh>
      <pointLight ref={light} position-y={0.5} color="#ffb060" intensity={9} distance={9} decay={2} />
    </group>
  );
}

function Mandap() {
  const { blooms, petals } = useMemo(buildFlowers, []);
  const corners: [number, number][] = [
    [POST, POST],
    [-POST, POST],
    [POST, -POST],
    [-POST, -POST],
  ];
  return (
    <group>
      {/* Stepped platform */}
      <mesh position-y={0.09}>
        <cylinderGeometry args={[3.05, 3.15, 0.18, 64]} />
        <meshStandardMaterial color="#e7dcc4" roughness={0.6} />
      </mesh>
      <mesh position-y={0.27}>
        <cylinderGeometry args={[2.65, 2.7, 0.18, 64]} />
        <meshStandardMaterial color={IVORY} roughness={0.5} />
      </mesh>
      <mesh position-y={0.365} rotation-x={Math.PI / 2}>
        <torusGeometry args={[2.66, 0.025, 8, 96]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} />
      </mesh>

      {corners.map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <mesh position-y={0.36 + (TOP - 0.36) / 2}>
            <cylinderGeometry args={[0.085, 0.1, TOP - 0.36, 16]} />
            <meshStandardMaterial color={IVORY} roughness={0.45} />
          </mesh>
          <mesh position-y={0.44}>
            <boxGeometry args={[0.34, 0.16, 0.34]} />
            <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
          </mesh>
          {/* Gathered drape */}
          <mesh position-y={TOP - 1.25}>
            <cylinderGeometry args={[0.34, 0.13, 2.3, 14, 1, true]} />
            <meshStandardMaterial
              color="#fbf6ea"
              roughness={0.9}
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
            />
          </mesh>
        </group>
      ))}

      {/* Canopy frame and roof */}
      {[POST, -POST].map((o) => (
        <group key={o}>
          <mesh position={[0, TOP, o]}>
            <boxGeometry args={[POST * 2 + 0.3, 0.12, 0.12]} />
            <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[o, TOP, 0]}>
            <boxGeometry args={[0.12, 0.12, POST * 2 + 0.3]} />
            <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <mesh position-y={TOP + 0.62} rotation-y={Math.PI / 4}>
        <coneGeometry args={[2.5, 1.1, 4, 1, true]} />
        <meshStandardMaterial color="#fbf6ea" roughness={0.85} side={THREE.DoubleSide} flatShading />
      </mesh>
      <mesh position-y={TOP + 1.27}>
        <sphereGeometry args={[0.13, 20, 16]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position-y={TOP + 1.5}>
        <coneGeometry args={[0.05, 0.3, 12]} />
        <meshStandardMaterial color={GOLD} metalness={1} roughness={0.2} />
      </mesh>

      {/* Low seating either side of the sacred fire */}
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 0.45, -0.45]}>
          <boxGeometry args={[0.75, 0.16, 0.6]} />
          <meshStandardMaterial color="#b9844a" roughness={0.7} />
        </mesh>
      ))}
      <Flame />

      {/* Standing brass lamps flanking the aisle */}
      {[-2.9, 2.9].map((x) => (
        <group key={x} position={[x, 0, 2.4]}>
          <mesh position-y={0.75}>
            <cylinderGeometry args={[0.025, 0.05, 1.5, 12]} />
            <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.25} />
          </mesh>
          <mesh position-y={1.58}>
            <sphereGeometry args={[0.1, 16, 12]} />
            <meshBasicMaterial color="#ffd89a" toneMapped={false} />
          </mesh>
          <pointLight position-y={1.7} color="#ffcf8a" intensity={5} distance={7} decay={2} />
        </group>
      ))}

      <Blooms items={blooms} />
      <Blooms items={petals} flat />
    </group>
  );
}

function CameraRig({ progress, onReady }: { progress: MotionValue<number>; onReady: () => void }) {
  const ready = useRef(false);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = Math.min(1, Math.max(0, progress.get()));
    const eased = p * p * (3 - 2 * p);
    const t = state.clock.elapsedTime;
    // On tall, narrow screens stand further back so the mandap still fits
    const fit = Math.max(1, 1.05 / state.viewport.aspect);
    const angle = -0.8 + eased * 1.6 + Math.sin(t * 0.18) * 0.04 + state.pointer.x * 0.14;
    const radius = (14.5 - eased * 3.2) * fit;
    const height = 3.4 - eased * 1.5 + state.pointer.y * 0.35;

    target.set(Math.sin(angle) * radius, height, Math.cos(angle) * radius);
    state.camera.position.lerp(target, 1 - Math.exp(-3.5 * dt));
    state.camera.lookAt(0, 2.9, 0);

    if (!ready.current) {
      ready.current = true;
      state.camera.position.copy(target);
      onReady();
    }
  });
  return null;
}

export default function MandapScene({
  progress,
  active,
  onReady,
}: {
  progress: MotionValue<number>;
  active: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 34, near: 0.1, far: 80, position: [-8, 3.4, 8] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.55} color="#fff2dc" />
      <hemisphereLight args={["#ffe9c4", "#1d4034", 0.7]} />
      <directionalLight position={[6, 9, 7]} intensity={2.1} color="#ffe2b0" />
      <directionalLight position={[-7, 5, -6]} intensity={0.6} color="#9fd2c0" />
      <Environment resolution={64}>
        <Lightformer intensity={2.2} color="#ffe6bd" position={[0, 7, 0]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
        <Lightformer intensity={1.2} color="#ffd9a0" position={[7, 2, 3]} rotation-y={-Math.PI / 2} scale={[14, 4, 1]} />
        <Lightformer intensity={0.7} color="#8fc7b3" position={[-7, 2, -3]} rotation-y={Math.PI / 2} scale={[14, 4, 1]} />
      </Environment>
      <Lawn />
      <Mandap />
      <FallingPetals />
      <Sparkles count={110} scale={[11, 6, 11]} position={[0, 3, 0]} size={3.2} speed={0.3} color="#f0cf85" opacity={0.85} />
      <CameraRig progress={progress} onReady={onReady} />
    </Canvas>
  );
}
