"use client";

import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import BasicScene from "./BasicScene";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";

// 🎯 Camera Controller
function CameraController({ view }: { view: string }) {
  const { camera } = useThree();

  useEffect(() => {
    switch (view) {
      case "front":
        camera.position.set(0, 2.5, 7);
        break;
      case "side":
        camera.position.set(7, 2.5, 0);
        break;
      case "top":
        camera.position.set(0, 9, 0.01);
        break;
      default:
        camera.position.set(5, 4, 7); // 👈 improved default
    }

    camera.lookAt(0, 0, 0);
  }, [view, camera]);

  return null;
}

export default function CarViewer({
  view,
  focus,
}: {
  view: string;
  focus: string | null;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [5, 4, 7], fov: 45 }} // 👈 better perspective
        gl={{ alpha: true }}
      >
        {/* 🌫️ Ambient base */}
        <ambientLight intensity={0.25} />

        {/* 🔥 Key light (soft, not harsh) */}
        <directionalLight
          position={[5, 6, 5]}
          intensity={0.8}
          color="#ffffff"
        />

        {/* 🔥 Fill light (cyan tone) */}
        <directionalLight
          position={[-5, 5, -5]}
          intensity={0.5}
          color="#00ffff"
        />

        {/* 🔥 Rim light (edge glow) */}
        <pointLight
          position={[-3, 3, -6]}
          intensity={1.2}
          color="#00ffff"
        />

        {/* 🔥 Top light (fix flat face issue) */}
        <directionalLight
          position={[0, 10, 0]}
          intensity={0.4}
          color="#ffffff"
        />

        <Suspense fallback={null}>
          {/* 🧱 Object */}
          <BasicScene focus={focus} />

          {/* 🌍 Reflections */}
          <Environment preset="studio" />

          {/* 🌫️ Shadow */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={12}
            blur={3}
            far={6}
          />

          {/* 🎯 Camera */}
          <CameraController view={view} />
        </Suspense>

        {/* 🎮 Controls */}
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.05}
          autoRotate={view === "360"}
          autoRotateSpeed={0.6} // 👈 smoother
        />
      </Canvas>
    </div>
  );
}