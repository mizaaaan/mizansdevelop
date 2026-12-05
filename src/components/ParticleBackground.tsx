import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const PARTICLE_COUNT = 15000;
const LINE_COUNT = 530;
const SPREAD = 140;
const LINE_LENGTH = 6;

const REPULSE_RADIUS = 20;
const REPULSE_FORCE = 0.04;
const COLOR_MIX_MAX = 0.4;
const SPRING = 0.02;
const DAMPING = 0.9;

const BASE_COLOR = new THREE.Color(0x001f3f);
const ACCENT_COLOR = new THREE.Color(0xccff00);

/**
 * Full-screen WebGL particle field. Fixed, z-0, and pointer-events-none —
 * mouse tracking is attached to `window` so clicks/hovers on content
 * above it keep working normally.
 */
export default function ParticleBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // --- Particle field (15,000 points) ---
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const originals = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = (Math.random() - 0.5) * SPREAD;
      const y = (Math.random() - 0.5) * SPREAD;
      const z = (Math.random() - 0.5) * SPREAD;
      positions.set([x, y, z], i * 3);
      originals.set([x, y, z], i * 3);
      colors.set([BASE_COLOR.r, BASE_COLOR.g, BASE_COLOR.b], i * 3);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // --- Energy lines (530), drifting forward in Z, looping ---
    const linePositions = new Float32Array(LINE_COUNT * 2 * 3);
    const lineSpeeds = new Float32Array(LINE_COUNT);

    for (let i = 0; i < LINE_COUNT; i++) {
      const x = (Math.random() - 0.5) * SPREAD;
      const y = (Math.random() - 0.5) * SPREAD;
      const z = (Math.random() - 0.5) * SPREAD;
      linePositions.set([x, y, z, x, y, z - LINE_LENGTH], i * 6);
      lineSpeeds[i] = 0.3 + Math.random() * 0.4;
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineDashedMaterial({
      color: 0x88aaff,
      transparent: true,
      opacity: 0.2,
      dashSize: 1,
      gapSize: 0.6,
    });

    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    lines.computeLineDistances();
    scene.add(lines);

    // --- Post-processing: bloom ---
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(mount.clientWidth, mount.clientHeight),
      0.8,
      0.1,
      1.0
    );
    composer.addPass(bloomPass);

    // --- Pointer tracking (window-level so pointer-events-none is safe) ---
    const pointerNDC = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();
    const pointerPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const pointerWorld = new THREE.Vector3();
    let hasPointer = false;

    const handlePointerMove = (e: PointerEvent) => {
      pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      hasPointer = true;
    };
    window.addEventListener("pointermove", handlePointerMove);

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId: number;
    const diff = new THREE.Vector3();

    const animate = () => {
      if (hasPointer) {
        raycaster.setFromCamera(pointerNDC, camera);
        raycaster.ray.intersectPlane(pointerPlane, pointerWorld);
      }

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const ix = i * 3;
        const px = positions[ix];
        const py = positions[ix + 1];
        const pz = positions[ix + 2];

        let mix = 0;

        if (hasPointer) {
          diff.set(px - pointerWorld.x, py - pointerWorld.y, pz - pointerWorld.z);
          const dist = diff.length();
          if (dist < REPULSE_RADIUS && dist > 0.0001) {
            const strength = (1 - dist / REPULSE_RADIUS) * REPULSE_FORCE;
            diff.normalize();
            velocities[ix] += diff.x * strength;
            velocities[ix + 1] += diff.y * strength;
            velocities[ix + 2] += diff.z * strength;
            mix = Math.min((1 - dist / REPULSE_RADIUS) * COLOR_MIX_MAX, COLOR_MIX_MAX);
          }
        }

        // Spring back toward the original resting position.
        velocities[ix] += (originals[ix] - px) * SPRING;
        velocities[ix + 1] += (originals[ix + 1] - py) * SPRING;
        velocities[ix + 2] += (originals[ix + 2] - pz) * SPRING;

        velocities[ix] *= DAMPING;
        velocities[ix + 1] *= DAMPING;
        velocities[ix + 2] *= DAMPING;

        positions[ix] += velocities[ix];
        positions[ix + 1] += velocities[ix + 1];
        positions[ix + 2] += velocities[ix + 2];

        colors[ix] = THREE.MathUtils.lerp(BASE_COLOR.r, ACCENT_COLOR.r, mix);
        colors[ix + 1] = THREE.MathUtils.lerp(BASE_COLOR.g, ACCENT_COLOR.g, mix);
        colors[ix + 2] = THREE.MathUtils.lerp(BASE_COLOR.b, ACCENT_COLOR.b, mix);
      }

      (particleGeometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
      (particleGeometry.getAttribute("color") as THREE.BufferAttribute).needsUpdate = true;

      for (let i = 0; i < LINE_COUNT; i++) {
        const base = i * 6;
        linePositions[base + 2] += lineSpeeds[i];
        linePositions[base + 5] += lineSpeeds[i];

        if (linePositions[base + 2] > SPREAD / 2) {
          const x = (Math.random() - 0.5) * SPREAD;
          const y = (Math.random() - 0.5) * SPREAD;
          const z = -SPREAD / 2;
          linePositions.set([x, y, z, x, y, z - LINE_LENGTH], base);
        }
      }
      (lineGeometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;

      composer.render();
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
  );
}
