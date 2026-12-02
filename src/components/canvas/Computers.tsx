import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import type { Group } from "three";

import CanvasLoader from "../layout/Loader";
import CanvasErrorBoundary from "../layout/CanvasErrorBoundary";
import { useIsMobile } from "../../hooks/useIsMobile";

const Computers: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const group = useRef<Group>(null);

  // Telefonda OrbitControls yo'q (u sahifani surishni to'sib qo'yadi),
  // shuning uchun modelni o'zimiz sekin aylantiramiz.
  useFrame((_state, delta) => {
    if (isMobile && group.current) {
      group.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <>
      {/* Yorug'lik: avvalgidan yorug'roq, lekin haddan oshmagan */}
      <hemisphereLight intensity={0.9} groundColor="#1a1630" />
      <ambientLight intensity={0.35} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={2500}
        decay={2}
        castShadow={!isMobile}
        shadow-mapSize={1024}
      />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <pointLight position={[0, 2, 4]} intensity={8} distance={20} />
      {/* Guruh modelning o'z joyida turadi — telefonda o'z o'qi atrofida aylanadi */}
      <group ref={group} position={isMobile ? [0, -3.6, 0] : [0, -4.25, -1.5]}>
        <primitive
          object={computer.scene}
          scale={isMobile ? 0.6 : 0.75}
          rotation={[-0.01, -0.2, -0.1]}
        />
      </group>
    </>
  );
};

const ComputersCanvas = () => {
  const isMobile = useIsMobile();

  return (
    <CanvasErrorBoundary>
      <Canvas
        frameloop="always" // avtomatik aylanish uchun doimiy kadrlar kerak
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        // Tik telefon ekranida gorizontal ko'rinish tor — kengroq burchak kerak
        camera={{ position: [20, 3, 5], fov: isMobile ? 50 : 25 }}
        gl={{ preserveDrawingBuffer: !isMobile, antialias: !isMobile }}
        // Telefonda canvas barmoq harakatlarini ushlamasin — sahifa erkin suriladi
        style={isMobile ? { pointerEvents: "none" } : undefined}
      >
        <Suspense fallback={<CanvasLoader />}>
          {!isMobile && (
            <OrbitControls
              autoRotate
              autoRotateSpeed={0.6}
              enablePan={false}
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
          )}
          <Computers isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
    </CanvasErrorBoundary>
  );
};

export default ComputersCanvas;
