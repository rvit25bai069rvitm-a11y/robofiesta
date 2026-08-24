"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Cinematic3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || window.innerHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060a, 0.035);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    currentMount.appendChild(renderer.domElement);

    // 3. Robotic Cyber Core Construction
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Central Energy Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.2, 3);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x051a24,
      emissive: 0x00fff0,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.9,
      wireframe: true,
    });
    const coreSphere = new THREE.Mesh(sphereGeo, sphereMat);
    coreGroup.add(coreSphere);

    // Inner Glowing Plasma Orb
    const innerGeo = new THREE.SphereGeometry(0.7, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x22e3ff,
      wireframe: false,
    });
    const innerOrb = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerOrb);

    // Outer Gyroscopic Ring 1 (Cyan Neon)
    const ringGeo1 = new THREE.TorusGeometry(2.0, 0.04, 16, 100);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x00fff0,
      emissive: 0x00fff0,
      emissiveIntensity: 0.8,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    coreGroup.add(ring1);

    // Outer Gyroscopic Ring 2 (Purple Plasma)
    const ringGeo2 = new THREE.TorusGeometry(2.5, 0.03, 16, 100);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0xb388ff,
      emissive: 0xb388ff,
      emissiveIntensity: 0.7,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI / 2;
    coreGroup.add(ring2);

    // Outer Gyroscopic Ring 3 (Segmented Orbit)
    const ringGeo3 = new THREE.TorusGeometry(3.0, 0.02, 16, 80);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x22e3ff,
      emissiveIntensity: 0.4,
      wireframe: true,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.y = Math.PI / 3;
    coreGroup.add(ring3);

    // 4. Floating Cyber Dust Particle Field
    const particleCount = 1200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 25;
      particlePositions[i + 1] = (Math.random() - 0.5) * 25;
      particlePositions[i + 2] = (Math.random() - 0.5) * 20;
      particleScales[i / 3] = Math.random() * 0.05 + 0.01;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00fff0,
      size: 0.06,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0x050814, 2.0);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x00fff0, 4, 20);
    pointLightCyan.position.set(3, 3, 3);
    scene.add(pointLightCyan);

    const pointLightMagenta = new THREE.PointLight(0xb388ff, 3, 20);
    pointLightMagenta.position.set(-3, -2, -2);
    scene.add(pointLightMagenta);

    // 6. Interaction & Scroll Tracking
    let targetRotationX = 0;
    let targetRotationY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 7. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Scroll Progress mapping
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollFraction = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Rotate core elements
      coreGroup.rotation.y = elapsedTime * 0.2 + mouseX * 0.4;
      coreGroup.rotation.x = Math.sin(elapsedTime * 0.3) * 0.2 + mouseY * 0.3;

      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.y = elapsedTime * 0.3;
      ring3.rotation.x = -elapsedTime * 0.25;

      // Pulse inner orb
      const pulse = 1 + Math.sin(elapsedTime * 3) * 0.08;
      innerOrb.scale.set(pulse, pulse, pulse);

      // Camera dynamic dolly based on scroll
      camera.position.z = 8 - scrollFraction * 3.5;
      camera.position.y = -scrollFraction * 2.0;

      // Color shift towards warm gold in Act IV & V (scroll > 0.65)
      if (scrollFraction > 0.65) {
        const warmFactor = (scrollFraction - 0.65) / 0.35;
        sphereMat.emissive.setHex(0xffb347);
        sphereMat.emissiveIntensity = 0.5 + warmFactor * 0.5;
        pointLightCyan.color.setHex(0xffb347);
      } else {
        sphereMat.emissive.setHex(0x00fff0);
        sphereMat.emissiveIntensity = 0.6;
        pointLightCyan.color.setHex(0x00fff0);
      }

      // Rotate particle cloud
      particles.rotation.y = elapsedTime * 0.03;
      particles.rotation.x = elapsedTime * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none w-full h-full overflow-hidden"
    />
  );
}
