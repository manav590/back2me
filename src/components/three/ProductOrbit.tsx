import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { makeQRTexture } from "./StickerScene";

function StickerMesh({ seed, tint, position, rotation, scale = 1 }: {
  seed: string;
  tint: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  const texture = useMemo(() => makeQRTexture(seed, tint), [seed, tint]);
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
    <group position={position} rotation={rotation} scale={scale}>
      <RoundedBox args={[2.2, 2.2, 0.1]} radius={0.18} smoothness={5} material={materials} />
    </group>
  );
}

export default function ProductOrbit({ seed, tint = "#7C8CFF", className }: { seed: string; tint?: string; className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas dpr={[1, 1.8]} camera={{ position: [0.6, 0.4, 6], fov: 36 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <pointLight position={[-5, -2, 3]} intensity={12} color={tint} />
        <pointLight position={[5, 2, -3]} intensity={8} color="#FFB25E" />
        <Suspense fallback={null}>
          <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.5}>
            {/* Fanned pack of three */}
            <StickerMesh seed={`${seed}-back`} tint={tint} position={[-0.55, -0.28, -0.5]} rotation={[0, 0.32, 0.1]} scale={0.94} />
            <StickerMesh seed={`${seed}-mid`} tint={tint} position={[0.32, 0.1, -0.25]} rotation={[0, -0.18, -0.06]} scale={0.97} />
            <StickerMesh seed={seed} tint={tint} position={[0, 0, 0.15]} rotation={[0, 0.06, 0.02]} />
          </Float>
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} minPolarAngle={Math.PI / 3} maxPolarAngle={(Math.PI * 2) / 3} />
      </Canvas>
    </div>
  );
}
