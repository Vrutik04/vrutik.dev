import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks";
import { attachThreeResizeObserver, disposeSceneResources } from "../../utils";

function createVShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.98, 0.85);
  s.lineTo(-0.42, -0.85);
  s.lineTo(-0.18, -0.85);
  s.lineTo(0.38, 0.85);
  s.lineTo(0.1, 0.85);
  s.lineTo(-0.3, -0.42);
  s.lineTo(-0.7, 0.85);
  s.closePath();
  return s;
}

function createSuperscriptTwoShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0.44, 0.28);
  s.lineTo(1.02, 0.28);
  s.lineTo(1.02, 0.41);
  s.lineTo(0.64, 0.41);
  s.lineTo(0.89, 0.65);
  s.quadraticCurveTo(1.04, 0.79, 0.98, 0.93);
  s.quadraticCurveTo(0.9, 1.04, 0.72, 1.04);
  s.quadraticCurveTo(0.5, 1.03, 0.45, 0.84);
  s.lineTo(0.59, 0.81);
  s.quadraticCurveTo(0.62, 0.91, 0.73, 0.91);
  s.quadraticCurveTo(0.84, 0.91, 0.86, 0.82);
  s.quadraticCurveTo(0.87, 0.74, 0.77, 0.65);
  s.lineTo(0.44, 0.38);
  s.closePath();
  return s;
}

export interface Emblem3DProps {
  className?: string;
  scale?: number;
}

/**
 * Reusable Three.js 3D mathematical V² emblem calibrated for both light and dark modes.
 */
export function Emblem3D({ className = "h-40 w-44 sm:h-44 sm:w-48", scale = 1.16 }: Emblem3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const materialsRef = useRef<{
    vMat: THREE.MeshPhysicalMaterial;
    twoMat: THREE.MeshPhysicalMaterial;
  } | null>(null);

  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;
    if (theme === "light") {
      mats.vMat.color.setHex(0x1e293b);
      mats.twoMat.color.setHex(0x4f46e5);
    } else {
      mats.vMat.color.setHex(0xf8fafc);
      mats.twoMat.color.setHex(0x818cf8);
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isLight = themeRef.current === "light";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const initialAspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(38, initialAspect, 0.1, 50);
    camera.position.set(0, 0, 3.65 / Math.min(initialAspect, 1));

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    const letterGroup = new THREE.Group();
    letterGroup.position.set(-0.04, -0.08, 0);
    letterGroup.scale.setScalar(scale);
    emblemGroup.add(letterGroup);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.3,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.042,
      bevelOffset: 0,
      bevelSegments: 5,
      curveSegments: 24,
    };

    const vGeo = new THREE.ExtrudeGeometry(createVShape(), extrudeSettings);
    vGeo.translate(0, 0, -0.15);
    const vMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0x1e293b : 0xf8fafc,
      metalness: 0.45,
      roughness: 0.2,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12,
    });
    letterGroup.add(new THREE.Mesh(vGeo, vMat));

    const twoGeo = new THREE.ExtrudeGeometry(createSuperscriptTwoShape(), {
      ...extrudeSettings,
      depth: 0.26,
      bevelThickness: 0.045,
      bevelSize: 0.032,
    });
    twoGeo.translate(0, 0, -0.13);
    const twoMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0x4f46e5 : 0x818cf8,
      metalness: 0.55,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: isLight ? 0x312e81 : 0x4338ca,
      emissiveIntensity: isLight ? 0.12 : 0.28,
    });
    letterGroup.add(new THREE.Mesh(twoGeo, twoMat));

    materialsRef.current = { vMat, twoMat };

    scene.add(new THREE.AmbientLight(0xffffff, 0.95));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight1 = new THREE.PointLight(0x6366f1, 2.5, 14);
    rimLight1.position.set(-3, 2, 3);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0x38bdf8, 2.2, 14);
    rimLight2.position.set(3, -2, 3);
    scene.add(rimLight2);

    let targetRotX = 0;
    let targetRotY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotY = nx * 0.32;
      targetRotX = -ny * 0.24;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    const detachResize = attachThreeResizeObserver(container, camera, renderer);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = reducedMotion ? 0 : clock.getElapsedTime();

      const idleYaw = Math.sin(t * 1.15) * 0.2;
      const idlePitch = Math.cos(t * 0.9) * 0.07;
      emblemGroup.position.y = Math.sin(t * 1.6) * 0.045;

      emblemGroup.rotation.y += (idleYaw + targetRotY - emblemGroup.rotation.y) * 0.08;
      emblemGroup.rotation.x += (idlePitch + targetRotX - emblemGroup.rotation.x) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      detachResize();
      disposeSceneResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      materialsRef.current = null;
    };
  }, [scale]);

  return (
    <div ref={containerRef} aria-label="V squared 3D emblem" className={`relative ${className}`} />
  );
}
