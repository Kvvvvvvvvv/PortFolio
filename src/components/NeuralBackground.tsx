import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Theme } from '../hooks/useTheme';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface NeuralBackgroundProps {
  theme: Theme;
}

function StaticNeuralFallback({ theme }: { theme: Theme }) {
  const stroke = theme === 'dark' ? '#22d3ee' : '#0891b2';
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke={stroke} strokeOpacity="0.24" strokeWidth="1">
        <line x1="160" y1="180" x2="360" y2="120" />
        <line x1="160" y1="180" x2="310" y2="340" />
        <line x1="360" y1="120" x2="580" y2="220" />
        <line x1="310" y1="340" x2="580" y2="220" />
        <line x1="580" y1="220" x2="820" y2="150" />
        <line x1="580" y1="220" x2="770" y2="410" />
        <line x1="820" y1="150" x2="1030" y2="260" />
        <line x1="770" y1="410" x2="1030" y2="260" />
        <line x1="770" y1="410" x2="960" y2="540" />
        <line x1="310" y1="340" x2="480" y2="520" />
        <line x1="480" y1="520" x2="770" y2="410" />
      </g>
      <g fill={stroke} fillOpacity="0.55">
        {[
          [160, 180],
          [360, 120],
          [310, 340],
          [580, 220],
          [820, 150],
          [770, 410],
          [1030, 260],
          [960, 540],
          [480, 520],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="3.5" />
        ))}
      </g>
    </svg>
  );
}

export function NeuralBackground({ theme }: NeuralBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, supportsWebGL, isLowPower } = useDeviceCapabilities();
  const [webglFailed, setWebglFailed] = useState(false);

  const shouldRender3D = supportsWebGL && !prefersReducedMotion && !webglFailed;

  useEffect(() => {
    if (!shouldRender3D) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isLowPower,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 1.75));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 26;

    const group = new THREE.Group();
    scene.add(group);

    // Node setup (lighter on constrained devices)
    const nodeCount = isLowPower ? 38 : 68;
    const bounds = { x: 24, y: 13, z: 10 };
    const positions = new Float32Array(nodeCount * 3);
    const velocities: Array<{ x: number; y: number; z: number }> = [];

    for (let i = 0; i < nodeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * bounds.x * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * bounds.y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z * 2;
      velocities.push({
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.012,
        z: (Math.random() - 0.5) * 0.008,
      });
    }

    const accentHex = theme === 'dark' ? 0x22d3ee : 0x0891b2;
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      color: accentHex,
      size: isLowPower ? 0.24 : 0.28,
      transparent: true,
      opacity: theme === 'dark' ? 0.8 : 0.65,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(nodeGeometry, nodeMaterial);
    group.add(points);

    // Pre-allocate line buffer for dynamic neural edges
    const maxSegments = nodeCount * 6;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: theme === 'dark' ? 0.19 : 0.16,
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    group.add(lines);

    // Mouse parallax
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Pause animation when hero is offscreen or tab is hidden
    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const connectionDistanceSq = isLowPower ? 42 : 49;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const posAttr = nodeGeometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < nodeCount; i++) {
        const ix = i * 3;
        const v = velocities[i];
        arr[ix] += v.x;
        arr[ix + 1] += v.y;
        arr[ix + 2] += v.z;

        if (arr[ix] > bounds.x || arr[ix] < -bounds.x) v.x *= -1;
        if (arr[ix + 1] > bounds.y || arr[ix + 1] < -bounds.y) v.y *= -1;
        if (arr[ix + 2] > bounds.z || arr[ix + 2] < -bounds.z) v.z *= -1;
      }
      posAttr.needsUpdate = true;

      let segIndex = 0;
      for (let i = 0; i < nodeCount && segIndex < maxSegments; i++) {
        const ix = i * 3;
        for (let j = i + 1; j < nodeCount && segIndex < maxSegments; j++) {
          const jx = j * 3;
          const dx = arr[ix] - arr[jx];
          const dy = arr[ix + 1] - arr[jx + 1];
          const dz = arr[ix + 2] - arr[jx + 2];
          if (dx * dx + dy * dy + dz * dz < connectionDistanceSq) {
            const offset = segIndex * 6;
            linePositions[offset] = arr[ix];
            linePositions[offset + 1] = arr[ix + 1];
            linePositions[offset + 2] = arr[ix + 2];
            linePositions[offset + 3] = arr[jx];
            linePositions[offset + 4] = arr[jx + 1];
            linePositions[offset + 5] = arr[jx + 2];
            segIndex++;
          }
        }
      }
      lineGeometry.setDrawRange(0, segIndex * 2);
      (lineGeometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;

      pointer.x += (pointer.targetX - pointer.x) * 0.035;
      pointer.y += (pointer.targetY - pointer.y) * 0.035;
      group.rotation.y = pointer.x * 0.22;
      group.rotation.x = pointer.y * 0.14;

      renderer.render(scene, camera);
    };

    animate();

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldRender3D, isLowPower, theme]);

  if (!shouldRender3D) {
    return <StaticNeuralFallback theme={theme} />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
