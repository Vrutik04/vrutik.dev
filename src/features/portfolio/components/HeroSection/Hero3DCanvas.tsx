import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "@/hooks";
import {
  attachThreeResizeObserver,
  createSphericalParticles,
  disposeSceneResources,
  getThreePalette,
} from "../../utils";

/**
 * Interactive, theme-aware Three.js 3D orbital centerpiece for the Hero section.
 */
export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const materialsRef = useRef<{
    icoMat: THREE.MeshStandardMaterial;
    vertexMat: THREE.PointsMaterial;
    coreMat: THREE.MeshStandardMaterial;
    ring1Mat: THREE.MeshBasicMaterial;
    ring2Mat: THREE.MeshBasicMaterial;
    nodeMat: THREE.MeshBasicMaterial;
    particlesMat: THREE.PointsMaterial;
  } | null>(null);

  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;
    const palette = getThreePalette(theme);
    mats.icoMat.color.setHex(palette.wireframe);
    mats.icoMat.opacity = palette.wireframeOpacity;
    mats.vertexMat.color.setHex(palette.particles);
    mats.vertexMat.blending = palette.blending;
    mats.vertexMat.needsUpdate = true;
    mats.coreMat.color.setHex(palette.core);
    mats.coreMat.opacity = palette.coreOpacity;
    mats.ring1Mat.color.setHex(palette.ringPrimary);
    mats.ring1Mat.opacity = palette.ringOpacity;
    mats.ring2Mat.color.setHex(palette.ringSecondary);
    mats.ring2Mat.opacity = palette.ringOpacity * 0.78;
    mats.nodeMat.color.setHex(palette.node);
    mats.particlesMat.color.setHex(palette.particles);
    mats.particlesMat.opacity = palette.particleOpacity;
    mats.particlesMat.blending = palette.blending;
    mats.particlesMat.needsUpdate = true;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const palette = getThreePalette(themeRef.current);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.z = 7.0;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.y = 0.4;
    scene.add(group);

    // Primary wireframe icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(1.85, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: palette.wireframe,
      wireframe: true,
      transparent: true,
      opacity: palette.wireframeOpacity,
      roughness: 0.2,
      metalness: 0.85,
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMat);
    group.add(icosahedron);

    // Vertex nodes
    const vertexMat = new THREE.PointsMaterial({
      color: palette.particles,
      size: 0.075,
      transparent: true,
      opacity: 0.9,
      blending: palette.blending,
    });
    const vertexPoints = new THREE.Points(icoGeometry, vertexMat);
    group.add(vertexPoints);

    // Inner nucleus
    const coreGeometry = new THREE.IcosahedronGeometry(0.92, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: palette.core,
      wireframe: true,
      transparent: true,
      opacity: palette.coreOpacity,
    });
    const core = new THREE.Mesh(coreGeometry, coreMat);
    group.add(core);

    // Concentric orbital rings
    const ringGroup = new THREE.Group();
    ringGroup.rotation.x = Math.PI * 0.42;
    group.add(ringGroup);

    const ringGeometry1 = new THREE.TorusGeometry(2.55, 0.016, 16, 180);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: palette.ringPrimary,
      transparent: true,
      opacity: palette.ringOpacity,
    });
    ringGroup.add(new THREE.Mesh(ringGeometry1, ring1Mat));

    const ringGeometry2 = new THREE.TorusGeometry(2.95, 0.012, 16, 180);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: palette.ringSecondary,
      transparent: true,
      opacity: palette.ringOpacity * 0.78,
    });
    ringGroup.add(new THREE.Mesh(ringGeometry2, ring2Mat));

    // Orbiting tech nodes
    const nodeGeometry = new THREE.SphereGeometry(0.065, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: palette.node,
      transparent: true,
      opacity: 0.95,
    });

    const orbitalNodes: THREE.Mesh[] = [];
    const nodeCount = 3;
    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMat);
      ringGroup.add(node);
      orbitalNodes.push(node);
    }

    // Floating constellation particles
    const particlesGeometry = createSphericalParticles(135, 2.4, 2.2);
    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      color: palette.particles,
      transparent: true,
      opacity: palette.particleOpacity,
      blending: palette.blending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMat);
    group.add(particles);

    materialsRef.current = {
      icoMat,
      vertexMat,
      coreMat,
      ring1Mat,
      ring2Mat,
      nodeMat,
      particlesMat,
    };

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const pointLight1 = new THREE.PointLight(0x6366f1, 2.5, 20);
    pointLight1.position.set(4, 3, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x38bdf8, 2.0, 20);
    pointLight2.position.set(-4, -3, 4);
    scene.add(pointLight2);

    let targetRotationX = 0;
    let targetRotationY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = mouseX * 0.35;
      targetRotationX = -mouseY * 0.35;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    const detachResize = attachThreeResizeObserver(container, camera, renderer);

    let animationFrameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = reducedMotion ? 0 : clock.getElapsedTime();

      icosahedron.rotation.y = elapsedTime * 0.12;
      vertexPoints.rotation.y = elapsedTime * 0.12;
      core.rotation.y = -elapsedTime * 0.16;

      const orbitSpeed = elapsedTime * 0.32;
      orbitalNodes.forEach((node, idx) => {
        const angle = orbitSpeed + (idx * Math.PI * 2) / nodeCount;
        node.position.x = Math.cos(angle) * 2.55;
        node.position.y = Math.sin(angle) * 2.55;
      });

      particles.rotation.y = elapsedTime * 0.035;

      group.rotation.x += (targetRotationX - group.rotation.x) * 0.05;
      group.rotation.y += (targetRotationY - group.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("pointermove", handlePointerMove);
      detachResize();
      disposeSceneResources(scene);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      materialsRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-75 dark:opacity-90 overflow-hidden"
      aria-hidden="true"
    />
  );
}
