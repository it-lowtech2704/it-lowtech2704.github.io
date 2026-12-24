import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Architectural WebGL topological wave ground.
 * Renders a restrained wireframe contour plane that subtly responds to pointer movement,
 * staying calm when prefers-reduced-motion is active or WebGL is unavailable.
 */
export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 3.6, 8.2);
    camera.lookAt(0, 0, 0);

    const segX = 46;
    const segY = 28;
    const planeGeom = new THREE.PlaneGeometry(16, 10, segX, segY);
    planeGeom.rotateX(-Math.PI * 0.44);

    const posAttr = planeGeom.attributes.position as THREE.BufferAttribute;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      baseY[i] = posAttr.getY(i);
    }

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b3f47,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const terrain = new THREE.Mesh(planeGeom, wireMat);
    terrain.position.set(0.8, -0.9, 0);
    scene.add(terrain);

    const accentGeom = new THREE.PlaneGeometry(16, 10, 24, 14);
    accentGeom.rotateX(-Math.PI * 0.44);
    const accentPos = accentGeom.attributes.position as THREE.BufferAttribute;
    const accentBaseY = new Float32Array(accentPos.count);
    for (let i = 0; i < accentPos.count; i++) {
      accentBaseY[i] = accentPos.getY(i);
    }
    const accentMat = new THREE.MeshBasicMaterial({
      color: 0xd49653,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const accentMesh = new THREE.Mesh(accentGeom, accentMat);
    accentMesh.position.set(0.8, -0.88, -0.15);
    scene.add(accentMesh);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const deformPlane = (
      attr: THREE.BufferAttribute,
      origY: Float32Array,
      t: number,
      px: number,
      py: number,
    ) => {
      for (let i = 0; i < attr.count; i++) {
        const x = attr.getX(i);
        const z = attr.getZ(i);
        const wave =
          Math.sin(x * 0.45 + t * 0.55) * 0.34 +
          Math.cos(z * 0.55 - t * 0.42) * 0.28 +
          Math.sin((x + z) * 0.25 + t * 0.3) * 0.18;
        const dist = Math.hypot(x - px * 4, z + py * 3);
        const focusLift = Math.exp(-dist * 0.35) * 0.35;
        attr.setY(i, origY[i] + wave + focusLift);
      }
      attr.needsUpdate = true;
    };

    deformPlane(posAttr, baseY, 1.2, 0, 0);
    deformPlane(accentPos, accentBaseY, 1.2, 0, 0);
    renderer.render(scene, camera);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isVisible = true;

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (reducedMotion || !isVisible || document.hidden) return;

      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      deformPlane(posAttr, baseY, t, pointer.x, pointer.y);
      deformPlane(accentPos, accentBaseY, t * 0.92, pointer.x, pointer.y);
      camera.position.x = pointer.x * 0.35;
      camera.lookAt(0.4, -0.3, 0);

      renderer?.render(scene, camera);
    };

    if (!reducedMotion) {
      animate();
    }

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      planeGeom.dispose();
      wireMat.dispose();
      accentGeom.dispose();
      accentMat.dispose();
      renderer?.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full pointer-events-none" aria-hidden="true" />;
}

export default Hero3DCanvas;
