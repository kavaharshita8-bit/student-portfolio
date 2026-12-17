import { useEffect, useState } from 'react';

/**
 * Detects reduced-motion preference, mobile viewports, and WebGL support
 * so heavy 3D canvases gracefully fall back on low-end or constrained devices.
 */
export function useDevicePerformance() {
  const [state, setState] = useState({
    prefersReducedMotion: false,
    isLowPower: false,
    supportsWebGL: true,
    isMobile: false,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return Boolean(
          window.WebGLRenderingContext &&
            (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    };

    const update = () => {
      const cores = navigator.hardwareConcurrency || 4;
      const memory = navigator.deviceMemory || 4;
      const isMobile = window.innerWidth < 768;
      const supportsWebGL = checkWebGL();

      setState({
        prefersReducedMotion: mediaQuery.matches,
        isLowPower: !supportsWebGL || mediaQuery.matches || (cores <= 2 && memory <= 2),
        supportsWebGL,
        isMobile,
      });
    };

    update();
    mediaQuery.addEventListener('change', update);
    window.addEventListener('resize', update);

    return () => {
      mediaQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return state;
}
