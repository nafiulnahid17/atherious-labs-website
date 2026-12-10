"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export interface ChapterTheme {
  id: string;
  primary: string;
  secondary: string;
}

const CHAPTER_COLORS: Record<number, { primary: number; secondary: number; ringTilt: number }> = {
  0: { primary: 0x00d4ff, secondary: 0x2563eb, ringTilt: 0.32 }, // Cosmic Blue
  1: { primary: 0xff8c1a, secondary: 0xfbbf24, ringTilt: 0.55 }, // Solar Orange
  2: { primary: 0xf5c55a, secondary: 0xb47b2b, ringTilt: 0.18 }, // Royal Gold
  3: { primary: 0xff1e42, secondary: 0xbe123c, ringTilt: 0.48 }, // Crimson Red
  4: { primary: 0xa855f7, secondary: 0x6366f1, ringTilt: 0.38 }, // Cosmic Violet
  5: { primary: 0xe2e8f0, secondary: 0x94a3b8, ringTilt: 0.22 }, // Platinum Titanium
};

export default function CosmicCanvas({ activeChapter }: { activeChapter: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef(activeChapter);

  useEffect(() => {
    chapterRef.current = activeChapter;
  }, [activeChapter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 12;

    // Starfield particles
    const particleCount = 1100;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4;
      scales[i] = Math.random() * 1.4 + 0.4;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const starMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.065,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Orbital Rings Group
    const orbitGroup = new THREE.Group();
    scene.add(orbitGroup);

    const ringGeo1 = new THREE.TorusGeometry(4.8, 0.014, 16, 140);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = -0.25;
    orbitGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(6.4, 0.01, 16, 160);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI * 0.42;
    ring2.rotation.y = 0.32;
    orbitGroup.add(ring2);

    // Orbiting luminous nodes
    const nodeGeo = new THREE.SphereGeometry(0.09, 16, 16);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const orbNode1 = new THREE.Mesh(nodeGeo, nodeMat);
    const orbNode2 = new THREE.Mesh(nodeGeo, nodeMat);
    orbitGroup.add(orbNode1);
    orbitGroup.add(orbNode2);

    const targetPrimary = new THREE.Color(0x00d4ff);
    const targetSecondary = new THREE.Color(0x2563eb);
    const currentPrimary = new THREE.Color(0x00d4ff);
    const currentSecondary = new THREE.Color(0x2563eb);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const cfg = CHAPTER_COLORS[chapterRef.current] ?? CHAPTER_COLORS[0];

      targetPrimary.setHex(cfg.primary);
      targetSecondary.setHex(cfg.secondary);
      currentPrimary.lerp(targetPrimary, 0.045);
      currentSecondary.lerp(targetSecondary, 0.045);

      ringMat1.color.copy(currentPrimary);
      ringMat2.color.copy(currentSecondary);
      starMat.color.copy(currentPrimary).lerp(new THREE.Color(0xffffff), 0.35);
      nodeMat.color.copy(currentPrimary).lerp(new THREE.Color(0xffffff), 0.45);

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      if (!reducedMotion) {
        stars.rotation.y = t * 0.02 + pointer.x * 0.14;
        stars.rotation.x = -pointer.y * 0.09;

        ring1.rotation.z = t * 0.14;
        ring2.rotation.z = -t * 0.09;

        orbitGroup.rotation.y = pointer.x * 0.22;
        orbitGroup.rotation.x = THREE.MathUtils.lerp(
          orbitGroup.rotation.x,
          cfg.ringTilt - pointer.y * 0.16,
          0.04
        );

        const a1 = t * 0.55;
        orbNode1.position.set(
          Math.cos(a1) * 4.8,
          Math.sin(a1) * 4.8 * Math.cos(Math.PI * 0.36),
          Math.sin(a1) * 4.8 * Math.sin(Math.PI * 0.36)
        );

        const a2 = -t * 0.38 + 2.1;
        orbNode2.position.set(
          Math.cos(a2) * 6.4,
          Math.sin(a2) * 6.4 * Math.cos(Math.PI * 0.42),
          Math.sin(a2) * 6.4 * Math.sin(Math.PI * 0.42)
        );
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      starMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="cosmic-webgl-canvas" aria-hidden="true" />;
}
