import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../layout/Loader";
import CanvasErrorBoundary from "../layout/CanvasErrorBoundary";
import { useIsMobile } from "../../hooks/useIsMobile";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  const isMobile = useIsMobile();

  return (
    <CanvasErrorBoundary>
      <Canvas
      shadows
      frameloop="always" // autoRotate ishlashi uchun
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      // Telefonda sahifani surishni to'smasin
      style={isMobile ? { pointerEvents: "none" } : undefined}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          enablePan={false}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
    </CanvasErrorBoundary>
  );
};

export default EarthCanvas;
