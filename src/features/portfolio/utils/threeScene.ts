import * as THREE from "three";
import type { ResolvedTheme } from "@/hooks";

export interface ThreePalette {
  wireframe: number;
  wireframeOpacity: number;
  core: number;
  coreOpacity: number;
  ringPrimary: number;
  ringSecondary: number;
  ringOpacity: number;
  particles: number;
  particleOpacity: number;
  node: number;
  blending: THREE.Blending;
}

/**
 * Returns theme-calibrated Three.js colors and opacities so 3D scenes
 * stay crisp and legible in both light and dark modes.
 */
export function getThreePalette(theme: ResolvedTheme): ThreePalette {
  if (theme === "light") {
    return {
      wireframe: 0x4338ca,
      wireframeOpacity: 0.24,
      core: 0x6d28d9,
      coreOpacity: 0.18,
      ringPrimary: 0x4f46e5,
      ringSecondary: 0x0284c7,
      ringOpacity: 0.34,
      particles: 0x4f46e5,
      particleOpacity: 0.5,
      node: 0x4338ca,
      blending: THREE.NormalBlending,
    };
  }

  return {
    wireframe: 0x6366f1,
    wireframeOpacity: 0.32,
    core: 0x8b5cf6,
    coreOpacity: 0.22,
    ringPrimary: 0x818cf8,
    ringSecondary: 0x38bdf8,
    ringOpacity: 0.45,
    particles: 0xc7d2fe,
    particleOpacity: 0.72,
    node: 0xc7d2fe,
    blending: THREE.AdditiveBlending,
  };
}

/**
 * Creates a spherical shell of random 3D particle coordinates.
 */
export function createSphericalParticles(
  count: number,
  minRadius: number,
  radiusSpread: number,
): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = minRadius + Math.random() * radiusSpread;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

/**
 * Recursively disposes all geometries and materials inside a Three.js scene/group.
 */
export function disposeSceneResources(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
      obj.geometry.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach((mat) => mat.dispose());
    }
  });
}

/**
 * Attaches a ResizeObserver + renderer sizing helper to a container element.
 */
export function attachThreeResizeObserver(
  container: HTMLElement,
  camera: THREE.PerspectiveCamera,
  renderer: THREE.WebGLRenderer,
): () => void {
  const handleResize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  };

  const observer = new ResizeObserver(handleResize);
  observer.observe(container);
  window.addEventListener("resize", handleResize);

  return () => {
    observer.disconnect();
    window.removeEventListener("resize", handleResize);
  };
}
