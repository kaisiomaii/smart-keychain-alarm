"use client";

import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";
import { Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";


function OBJModel({ url, onReady }: { url: string; onReady?: (info: { center: THREE.Vector3; radius: number }) => void }) {
  const mtlUrl = url.replace(/\.obj$/i, ".mtl");
  const materials = useLoader(MTLLoader, mtlUrl) as any;
  const scene = useLoader(OBJLoader, url, (loader) => {
    materials?.preload?.();
    (loader as any).setMaterials(materials);
  }) as THREE.Object3D;

  const ref = useRef<THREE.Object3D>(null);
  const mountedRef = useRef(true);

   useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!ref.current) return;

    const box = new THREE.Box3().setFromObject(ref.current);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);

    // Auto-scale based on bounding box
    const scale = maxDim > 0 ? 0.9 / maxDim : 1;
    ref.current.scale.setScalar(scale);

    // Recompute bounds after scaling so we can position correctly
    ref.current.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(ref.current);

    // Center the model in X/Z and place its bottom on the grid (y = 0)
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    const minY = scaledBox.min.y;
    ref.current.position.set(-center.x, -minY, -center.z);

    const sphere = scaledBox.getBoundingSphere(new THREE.Sphere());
    const worldCenter = sphere.center.clone().add(ref.current.position);
    if (onReady) onReady({ center: worldCenter, radius: sphere.radius });
  }, [scene, onReady]);

  return <primitive ref={ref} object={scene} />;
}

function Model({ url, onReady }: { url: string; onReady?: (info: { center: THREE.Vector3; radius: number }) => void }) {
  const { scene } = useGLTF(url);
  const ref = useRef<THREE.Object3D>(null);

  useEffect(() => {
    if (!ref.current) return;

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

    // Recompute bounds after scaling so positioning is accurate
    ref.current.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(ref.current);

    // Center the model in X/Z and place its bottom on the grid (y = 0)
    const center = new THREE.Vector3();
    scaledBox.getCenter(center);
    const minY = scaledBox.min.y;
    ref.current.position.set(-center.x, -minY, -center.z);

    ref.current.rotation.y = Math.PI;

    // Debug info for visibility issues.
    const bounds = scaledBox.getSize(new THREE.Vector3()).toArray();
    const sphere = scaledBox.getBoundingSphere(new THREE.Sphere());
    console.log("Loaded GLTF scene:", {
      childCount: ref.current.children.length,
      bounds,
      radius: sphere.radius,
      hasGeometry,
    });
    const worldCenter = sphere.center.clone().add(ref.current.position);
    //if (onReady ) onReady({ center: worldCenter, radius: sphere.radius });
    if (onReady) {
  setTimeout(() => {
    onReady({ center: worldCenter, radius: sphere.radius });
  }, 0);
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
  }, [scene]);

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

function FitCamera({ target }: { target: { center: THREE.Vector3; radius: number } | null }) {
  const camera = useThree((state) => state.camera) as THREE.PerspectiveCamera;
  const controls = useThree((state) => state.controls) as any;

  useEffect(() => {
    if (!target) return;
    const { center, radius } = target;

    // Place camera at a distance so the bounding sphere fills more of the view
    const fov = THREE.MathUtils.degToRad(camera.fov);
    const distance = radius / Math.sin(fov / 2) * 1.05;
    camera.position.set(center.x, center.y + radius * 0.25, center.z + distance);
    camera.lookAt(center);

    if (controls) {
      controls.target.copy(center);
      controls.minDistance = Math.max(radius * 0.4, 0.5);
      controls.maxDistance = radius * 6;
      controls.update();
    }
  }, [camera, controls, target]);

  
  return null;
}

export default function ModelViewer({ modelUrl }: { modelUrl: string }) {
  const [fitTarget, setFitTarget] = useState<{ center: THREE.Vector3; radius: number } | null>(null);
  const isOBJ = modelUrl.endsWith(".obj");

  return (
    <div className="w-80 h-60 md:w-96 md:h-72 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden shadow relative">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        camera={{ position: [0, 0, 1.5], fov: 60 }}
      >
        <color attach="background" args={["#0f172a"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, 2, -5]} intensity={0.8} />

        <ModelErrorBoundary>
          <Suspense fallback={<LoaderFallback />}>
            {isOBJ ? (
              <OBJModel url={modelUrl} onReady={setFitTarget} />
            ) : (
              <Model url={modelUrl} onReady={setFitTarget} />
            )}
          </Suspense>
        </ModelErrorBoundary>
        <OrbitControls enableZoom={true} enablePan={false} />
        <FitCamera target={fitTarget} />
      </Canvas>

    </div>
  );
}
