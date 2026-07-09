import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/* Procedural QR-style texture drawn onto a canvas */
export function makeQRTexture(seed: string, tint: string) {
  const S = 512;
  const canvas = document.createElement("canvas");
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#10141c";
  ctx.fillRect(0, 0, S, S);

  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0;
    return h / 4294967295;
  };

  const N = 21;
  const pad = S * 0.14;
  const cell = (S - pad * 2) / N;
  ctx.fillStyle = "#F2F3F5";
  const inFinder = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);

  const rr = (x: number, y: number, w: number, hgt: number, rad: number) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, hgt, rad);
    ctx.fill();
  };

  for (let r = 0; r < N; r++)
    for (let c = 0; c < N; c++)
      if (!inFinder(r, c) && rand() > 0.52)
        rr(pad + c * cell + cell * 0.12, pad + r * cell + cell * 0.12, cell * 0.76, cell * 0.76, cell * 0.2);

  const finder = (fx: number, fy: number) => {
    const x = pad + fx * cell;
    const y = pad + fy * cell;
    ctx.strokeStyle = "#F2F3F5";
    ctx.lineWidth = cell;
    ctx.beginPath();
    ctx.roundRect(x + cell / 2, y + cell / 2, cell * 6, cell * 6, cell * 1.4);
    ctx.stroke();
    ctx.fillStyle = "#F2F3F5";
    rr(x + cell * 2, y + cell * 2, cell * 3, cell * 3, cell * 0.7);
  };
  finder(0, 0);
  finder(N - 7, 0);
  finder(0, N - 7);

  // brand corner
  ctx.fillStyle = tint;
  ctx.font = "600 22px 'JetBrains Mono', monospace";
  ctx.fillText("B2M", pad, S - pad * 0.35);
  ctx.fillStyle = "#8B94A7";
  ctx.font = "500 16px 'JetBrains Mono', monospace";
  ctx.textAlign = "right";
  ctx.fillText("SCAN TO RETURN", S - pad, S - pad * 0.35);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Sticker({ seed, tint }: { seed: string; tint: string }) {
  const texture = useMemo(() => makeQRTexture(seed, tint), [seed, tint]);
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x, 3 * delta);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y, 3 * delta);
    if (group.current) {
      group.current.rotation.y = pointer.current.x * 0.35;
      group.current.rotation.x = -pointer.current.y * 0.25;
    }
  });

  const materials = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({ color: "#141926", roughness: 0.5, metalness: 0.1 });
    const face = new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.25,
      metalness: 0.05,
      clearcoat: 0.8,
      clearcoatRoughness: 0.3,
    });
    const back = new THREE.MeshPhysicalMaterial({ color: "#0c0f16", roughness: 0.7 });
    return [side, side, side, side, face, back];
  }, [texture]);

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.9}>
        <RoundedBox args={[2.6, 2.6, 0.12]} radius={0.22} smoothness={6} material={materials} />
      </Float>
    </group>
  );
}

export default function StickerScene({
  seed = "B2M-7F4K-2Q9X",
  tint = "#7C8CFF",
  className,
}: {
  seed?: string;
  tint?: string;
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <pointLight position={[-5, -2, 3]} intensity={12} color={tint} />
        <pointLight position={[5, 2, -3]} intensity={8} color="#FFB25E" />
        <Suspense fallback={null}>
          <Sticker seed={seed} tint={tint} />
        </Suspense>
      </Canvas>
    </div>
  );
}
