"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import BasicScene from "./BasicScene";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";

// 🔥 Camera Controller (handles view changes)
function CameraController({ view, focus }: { view: string; focus: string | null }) {
  const { camera } = useThree();

  useEffect(() => {
    switch (view) {
      case "front":
        camera.position.set(0, 2, 8);
        break;
      case "side":
        camera.position.set(8, 2, 0);
        break;
      case "top":
        camera.position.set(0, 10, 0);
        break;
      case "360":
      default:
        camera.position.set(6, 3, 8);
        break;
    }

    camera.lookAt(0, 0, 0);
  }, [view, camera]);

  return null;
}

export default function CarViewer({ view, focus }: { view: string; focus: string | null }) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <div className="w-full h-full bg-black">
      <Canvas camera={{ position: [6, 3, 8], fov: 45 }}>
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />

        <Suspense fallback={null}>
          
          {/* Scene Object (temporary cube) */}
          <BasicScene />

          {/* Environment lighting */}
          <Environment preset="night" />

          {/* Ground shadow */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.5}
            scale={10}
            blur={2}
            far={5}
          />

          {/* Camera control logic */}
          <CameraController view={view} focus={focus}  />

        </Suspense>

        {/* User Controls */}
        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.05}
          autoRotate={view === "360"}
          autoRotateSpeed={1}
        />

      </Canvas>
    </div>
  );
}