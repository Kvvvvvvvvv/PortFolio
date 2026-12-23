import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  isLowPower: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' });
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(() => {
    if (typeof window === 'undefined') {
      return { prefersReducedMotion: false, supportsWebGL: false, isLowPower: true };
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cores = navigator.hardwareConcurrency ?? 4;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const isSmallScreen = window.innerWidth < 640;
    const isLowPower = cores <= 2 || memory <= 2 || isSmallScreen;
    return {
      prefersReducedMotion: reduced,
      supportsWebGL: detectWebGL(),
      isLowPower,
    };
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setCaps((prev) => ({ ...prev, prefersReducedMotion: e.matches }));
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return caps;
}
