"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function BasicScene({ focus }: { focus: string | null }) {
  const meshRef = useRef<any>(null);

  // 🎯 Dynamic color based on focus
  let color = "#ff6a00";

  if (focus === "aero") color = "#00ffff";
  if (focus === "power") color = "#ff0000";
  if (focus === "suspension") color = "#00ff00";
  if (focus === "chassis") color = "#ffff00";

  // 🔄 Subtle rotation (makes it feel alive)
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />

      <meshStandardMaterial
        color={color}
        metalness={0.35}      // less metallic = less glare
        roughness={0.65}      // smoother light falloff
        emissive={color}      // glow matches part
        emissiveIntensity={focus ? 0.2 : 0.05} // highlight effect
      />
    </mesh>
  );
}