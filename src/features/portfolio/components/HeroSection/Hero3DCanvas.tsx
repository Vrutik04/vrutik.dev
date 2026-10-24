import { useEffect, useRef } from "react";
import * as THREE from "three";

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100,
    );
    // Camera distance calibrated to give expansive, grand 3D presence
    camera.position.z = 7.0;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Group centered to embrace the portrait naturally
    const group = new THREE.Group();
    group.position.y = 0.4;
    scene.add(group);

    // 1. Primary wireframe icosahedron (restored to big, expansive scale)
    const icoGeometry = new THREE.IcosahedronGeometry(1.85, 1);
    const icoMaterial = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
      roughness: 0.2,
      metalness: 0.85,
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    group.add(icosahedron);

    // 2. Vertex glowing nodes on icosahedron
    const vertexPointsMaterial = new THREE.PointsMaterial({
      color: 0xa5b4fc,
      size: 0.075,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const vertexPoints = new THREE.Points(icoGeometry, vertexPointsMaterial);
    group.add(vertexPoints);

    // 3. Inner nucleus
    const coreGeometry = new THREE.IcosahedronGeometry(0.92, 2);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);

    // 4. Concentric Horizontal Orbital Rings (Symmetrically aligned, grand scale, no crossed angles)
    const ringGroup = new THREE.Group();
    // Tilt symmetrically towards viewer like Saturn's rings
    ringGroup.rotation.x = Math.PI * 0.42;
    group.add(ringGroup);

    // Primary inner ring (large diameter)
    const ringGeometry1 = new THREE.TorusGeometry(2.55, 0.016, 16, 180);
    const ringMaterial1 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeometry1, ringMaterial1);
    ringGroup.add(ring1);

    // Concentric outer halo ring (large diameter)
    const ringGeometry2 = new THREE.TorusGeometry(2.95, 0.012, 16, 180);
    const ringMaterial2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeometry2, ringMaterial2);
    ringGroup.add(ring2);

    // 5. Orbiting sparkling tech nodes along the primary ring
    const nodeGeometry = new THREE.SphereGeometry(0.065, 16, 16);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0xc7d2fe,
      transparent: true,
      opacity: 0.95,
    });

    const orbitalNodes: THREE.Mesh[] = [];
    const nodeCount = 3;
    for (let i = 0; i < nodeCount; i++) {
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      ringGroup.add(node);
      orbitalNodes.push(node);
    }

    // 6. Floating constellation particles (spherical shell)
    const particleCount = 135;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.045,
      color: 0xc7d2fe,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    group.add(particles);

    // 7. Ambient & Point Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x6366f1, 2.5, 20);
    pointLight1.position.set(4, 3, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x38bdf8, 2.0, 20);
    pointLight2.position.set(-4, -3, 4);
    scene.add(pointLight2);

    // Interactive mouse positioning
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (event.clientX / innerWidth) * 2 - 1;
      mouseY = -(event.clientY / innerHeight) * 2 + 1;
      targetRotationY = mouseX * 0.35;
      targetRotationX = -mouseY * 0.35;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Render loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth, harmonious rotation
      icosahedron.rotation.y = elapsedTime * 0.12;
      vertexPoints.rotation.y = elapsedTime * 0.12;
      core.rotation.y = -elapsedTime * 0.16;

      // Orbiting nodes around the ring
      const orbitSpeed = elapsedTime * 0.32;
      orbitalNodes.forEach((node, idx) => {
        const angle = orbitSpeed + (idx * Math.PI * 2) / nodeCount;
        node.position.x = Math.cos(angle) * 2.55;
        node.position.y = Math.sin(angle) * 2.55;
      });

      // Background particles slow spin
      particles.rotation.y = elapsedTime * 0.035;

      // Mouse-driven dampening
      group.rotation.x += (targetRotationX - group.rotation.x) * 0.05;
      group.rotation.y += (targetRotationY - group.rotation.y) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      icoGeometry.dispose();
      icoMaterial.dispose();
      vertexPointsMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      ringGeometry1.dispose();
      ringMaterial1.dispose();
      ringGeometry2.dispose();
      ringMaterial2.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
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
