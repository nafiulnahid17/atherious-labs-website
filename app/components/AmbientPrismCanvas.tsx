"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface AmbientPrismCanvasProps {
  activeChapter: number;
}

const CHAPTER_TINTS = [
  0x4f93ff, // 01 Sapphire
  0xf59e42, // 02 Burnished Amber
  0xe2b857, // 03 Antique Gold
  0xe12d4b, // 04 Crimson Silk
  0xa47ec9, // 05 Smoked Amethyst
  0x9fb8b3, // 06 Platinum Sage
];

export default function AmbientPrismCanvas({ activeChapter }: AmbientPrismCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetColorRef = useRef(new THREE.Color(CHAPTER_TINTS[0]));

  useEffect(() => {
    targetColorRef.current.setHex(CHAPTER_TINTS[activeChapter] ?? CHAPTER_TINTS[0]);
  }, [activeChapter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(CHAPTER_TINTS[0], 2.2, 30);
    rimLight.position.set(-5, -3, 6);
    scene.add(rimLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    const group = new THREE.Group();
    scene.add(group);

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd8e2f0,
      metalness: 0.92,
      roughness: 0.18,
      transparent: true,
      opacity: 0.32,
    });

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.08,
      transmission: 0.55,
      transparent: true,
      opacity: 0.24,
      clearcoat: 1,
    });

    const ringGeoA = new THREE.TorusGeometry(0.95, 0.075, 24, 64);
    const ringA = new THREE.Mesh(ringGeoA, metalMat);
    ringA.position.set(-2.3, 1.9, -1.2);
    ringA.rotation.set(0.7, 0.5, 0.2);
    group.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(1.15, 0.08, 24, 64);
    const ringB = new THREE.Mesh(ringGeoB, metalMat);
    ringB.position.set(4.5, -1.8, -1.8);
    ringB.rotation.set(-0.6, 0.8, 0.3);
    group.add(ringB);

    const prismGeoA = new THREE.OctahedronGeometry(0.42, 0);
    const prismA = new THREE.Mesh(prismGeoA, prismMat);
    prismA.position.set(3.2, 2.3, -0.8);
    group.add(prismA);

    const prismGeoB = new THREE.TetrahedronGeometry(0.45, 0);
    const prismB = new THREE.Mesh(prismGeoB, prismMat);
    prismB.position.set(0.6, -2.5, -1.0);
    group.add(prismB);

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const currentColor = new THREE.Color(CHAPTER_TINTS[0]);
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentColor.lerp(targetColorRef.current, 0.04);
      rimLight.color.copy(currentColor);

      ringA.rotation.x = 0.7 + Math.sin(t * 0.35) * 0.22;
      ringA.rotation.y = 0.5 + t * 0.12;
      ringA.position.y = 1.9 + Math.sin(t * 0.6) * 0.16;

      ringB.rotation.x = -0.6 + Math.cos(t * 0.3) * 0.2;
      ringB.rotation.y = 0.8 - t * 0.1;
      ringB.position.y = -1.8 + Math.cos(t * 0.55) * 0.18;

      prismA.rotation.y = t * 0.24;
      prismA.rotation.x = t * 0.14;
      prismA.position.y = 2.3 + Math.sin(t * 0.7 + 1) * 0.14;

      prismB.rotation.y = -t * 0.2;
      prismB.rotation.z = t * 0.16;
      prismB.position.y = -2.5 + Math.cos(t * 0.65 + 2) * 0.14;

      group.position.x += (mx * 0.45 - group.position.x) * 0.04;
      group.position.y += (-my * 0.32 - group.position.y) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      ringGeoA.dispose();
      ringGeoB.dispose();
      prismGeoA.dispose();
      prismGeoB.dispose();
      metalMat.dispose();
      prismMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="lv-prism-canvas" aria-hidden="true" />;
}
