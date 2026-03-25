"use client";

export default function BasicScene() {
  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial 
        color="#f97316"
        metalness={0.6}
        roughness={0.2}
      />
    </mesh>
  );
}