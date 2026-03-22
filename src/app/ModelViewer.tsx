"use client";

import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

function OBJModel({ url }: { url: string }) {
  const mtlUrl = url.replace(/\.obj$/i, ".mtl");
  const materials = useLoader(MTLLoader, mtlUrl) as any;
  const scene = useLoader(OBJLoader, url, (loader) => {
    materials?.preload?.();
    (loader as any).setMaterials(materials);
  }) as THREE.Object3D;

  const ref = useRef<THREE.Object3D>(null);
  const { camera, controls } = useThree();
  
  // Cast camera to PerspectiveCamera and controls to OrbitControls
  const perspectiveCamera = camera as THREE.PerspectiveCamera;
  const orbitControls = controls as OrbitControlsImpl | null;

  useEffect(() => {
    if (!ref.current) return;

    // First, reset transformations
    ref.current.position.set(0, 0, 0);
    ref.current.rotation.set(0, 0, 0);
    ref.current.scale.set(1, 1, 1);
    
    // Update matrix to get fresh bounds
    ref.current.updateMatrixWorld(true);
    
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    // Auto-scale based on bounding box
    const scale = maxDim > 0 ? 0.9 / maxDim : 1;
    ref.current.scale.setScalar(scale);

    // Recompute bounds after scaling
    ref.current.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(ref.current);

    // Center the model
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    const minY = scaledBox.min.y;
    
    // Apply rotation FIRST, then position
    ref.current.rotation.y = Math.PI / 2; // Face front for OBJ
    
    // Then set position to center
    ref.current.position.set(-center.x, -minY, -center.z);
    
    // Update bounds after rotation and position
    ref.current.updateMatrixWorld(true);
    const finalBox = new THREE.Box3().setFromObject(ref.current);
    
    // Fit camera to model
    const sphere = finalBox.getBoundingSphere(new THREE.Sphere());
    const worldCenter = sphere.center.clone();
    const radius = sphere.radius;

    // Place camera at a distance so the bounding sphere fills more of the view
    const fov = THREE.MathUtils.degToRad(perspectiveCamera.fov);
    const distance = radius / Math.sin(fov / 2) * 1.05;
    perspectiveCamera.position.set(worldCenter.x, worldCenter.y + radius * 0.25, worldCenter.z + distance);
    perspectiveCamera.lookAt(worldCenter);

    if (orbitControls) {
      orbitControls.target.copy(worldCenter);
      orbitControls.minDistance = Math.max(radius * 0.4, 0.5);
      orbitControls.maxDistance = radius * 6;
      orbitControls.update();
    }
  }, [scene, perspectiveCamera, orbitControls]);

  return <primitive ref={ref} object={scene} />;
}

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Object3D>(null);
  const { camera, controls } = useThree();
  
  // Cast camera to PerspectiveCamera and controls to OrbitControls
  const perspectiveCamera = camera as THREE.PerspectiveCamera;
  const orbitControls = controls as OrbitControlsImpl | null;

  useEffect(() => {
    if (!ref.current) return;

    // First, reset transformations
    ref.current.position.set(0, 0, 0);
    ref.current.rotation.set(0, 0, 0);
    ref.current.scale.set(1, 1, 1);
    
    // Update matrix to get fresh bounds
    ref.current.updateMatrixWorld(true);
    
    const box = new THREE.Box3().setFromObject(ref.current);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    // Check if the model has any geometry at all
    let hasGeometry = false;
    ref.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry) {
        hasGeometry = true;
      }
    });

    // Auto-scale based on bounding box
    const scale = maxDim > 0 ? 1.2 / maxDim : 1;
    ref.current.scale.setScalar(scale);

    // Recompute bounds after scaling
    ref.current.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(ref.current);

    // Center the model
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    const minY = scaledBox.min.y;
    
    // Apply rotation FIRST, then position
    ref.current.rotation.y = Math.PI / 2; // Face front for GLTF as well
    ref.current.rotation.x = 0;
    ref.current.rotation.z = 0;
    
    // Then set position to center
    ref.current.position.set(-center.x, -minY, -center.z);
    
    // Update bounds after rotation and position
    ref.current.updateMatrixWorld(true);
    const finalBox = new THREE.Box3().setFromObject(ref.current);
    
    // Debug info for visibility issues.
    const bounds = finalBox.getSize(new THREE.Vector3()).toArray();
    const sphere = finalBox.getBoundingSphere(new THREE.Sphere());
    console.log("Loaded GLTF scene:", {
      childCount: ref.current.children.length,
      bounds,
      radius: sphere.radius,
      hasGeometry,
    });

    // Fit camera to model
    const worldCenter = sphere.center.clone();
    const radius = sphere.radius;

    // Place camera at a distance so the bounding sphere fills more of the view
    const fov = THREE.MathUtils.degToRad(perspectiveCamera.fov);
    const distance = radius / Math.sin(fov / 2) * 1.05;
    perspectiveCamera.position.set(worldCenter.x, worldCenter.y + radius * 0.25, worldCenter.z + distance);
    perspectiveCamera.lookAt(worldCenter);

    if (orbitControls) {
      orbitControls.target.copy(worldCenter);
      orbitControls.minDistance = Math.max(radius * 0.4, 0.5);
      orbitControls.maxDistance = radius * 6;
      orbitControls.update();
    }

    // Force material visibility (common GLTF issue).
    ref.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Ensure material exists
        if (!child.material) {
          child.material = new THREE.MeshPhongMaterial({ color: 0x4f46e5 });
        }

        // Make sure it's an array or single material
        const materials = Array.isArray(child.material) ? child.material : [child.material];
        materials.forEach((mat) => {
          if (mat instanceof THREE.Material) {
            mat.side = THREE.DoubleSide;

            // Force visibility with emissive properties
            if (mat instanceof THREE.MeshStandardMaterial) {
              mat.emissive = new THREE.Color(0x4f46e5);
              mat.emissiveIntensity = 0.5;
              mat.roughness = 0.4;
              mat.metalness = 0.5;
            } else if (mat instanceof THREE.MeshPhongMaterial) {
              mat.emissive = new THREE.Color(0x4f46e5);
              mat.emissiveIntensity = 0.5;
            }

            // Ensure color is visible (not black/transparent)
            const matAny = mat as any;
            if (matAny?.color && typeof matAny.color.getHex === "function") {
              if (matAny.color.getHex() === 0x000000) {
                matAny.color.setHex(0x4f46e5); // Indigo color
              }
            }

            mat.needsUpdate = true;
          }
        });
      }
    });
  }, [scene, perspectiveCamera, orbitControls]);

  return <primitive ref={ref} object={scene} />;
}

function LoaderFallback() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="rounded bg-white/90 px-3 py-2 text-sm font-medium text-zinc-700 shadow-lg">
        Loading model... {Math.round(progress)}%
      </div>
    </Html>
  );
}

class ModelErrorBoundary extends Component<
  { children: React.ReactNode; onError?: (error: Error) => void },
  { error?: Error }
> {
  state: { error?: Error } = { error: undefined };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error) {
    this.setState({ error });
    if (this.props.onError) this.props.onError(error);
  }

  render() {
    if (this.state.error) {
      return (
        <Html center>
          <div className="rounded bg-red-100/90 px-3 py-2 text-sm font-medium text-red-700 shadow-lg">
            Failed to load model.
            <div className="mt-1 text-xs text-red-600">{this.state.error?.message}</div>
          </div>
        </Html>
      );
    }

    return this.props.children;
  }
}

export default function ModelViewer({ modelUrl }: { modelUrl: string }) {
  const isOBJ = modelUrl.endsWith(".obj");
  const [retryKey, setRetryKey] = useState(0);

  // Handle WebGL context loss by remounting the canvas
  useEffect(() => {
    const handleContextLoss = (event: Event) => {
      event.preventDefault();
      console.log("WebGL context lost, remounting canvas...");
      setRetryKey((prev) => prev + 1);
    };

    // Add event listener for context loss
    const canvas = document.querySelector("canvas");
    if (canvas) {
      canvas.addEventListener("webglcontextlost", handleContextLoss);
    }

    return () => {
      if (canvas) {
        canvas.removeEventListener("webglcontextlost", handleContextLoss);
      }
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow relative">
      <Canvas
        key={retryKey}
        gl={{ 
          antialias: true, 
          alpha: true,
          preserveDrawingBuffer: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false
        }}
        style={{ background: "transparent", width: "100%", height: "100%" }}
        camera={{ position: [0, 0, 1.5], fov: 45 }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            console.log('WebGL context lost, attempting to restore...');
          });
        }}
      >
        <color attach="background" args={["#0f172a"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, 2, -5]} intensity={0.8} />

        <ModelErrorBoundary>
          <Suspense fallback={<LoaderFallback />}>
            {isOBJ ? (
              <OBJModel url={modelUrl} />
            ) : (
              <Model url={modelUrl} />
            )}
          </Suspense>
        </ModelErrorBoundary>
        <OrbitControls 
          enableZoom={true} 
  enablePan={true}
  enableRotate={true}
  autoRotate={true}        // Set to true if you want auto-spin
  autoRotateSpeed={1.5}
  enableDamping={true}       // Smooth rotation
  dampingFactor={0.05}
  rotateSpeed={1.0}          // How fast it rotates when dragging
  zoomSpeed={1.2}            // How fast zooming responds
  panSpeed={0.8}             // How fast panning responds
  minDistance={0.5}          // How close you can zoom
  maxDistance={10}           // How far you can zoom
        />
      </Canvas>
    </div>
  );
}