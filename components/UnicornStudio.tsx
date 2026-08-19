'use client';
import React, { useEffect, useRef } from 'react';

interface UnicornStudioProps {
  projectId: string;
  width?: number;
  height?: number;
  className?: string;
}

declare global {
  interface Window {
    UnicornStudio: {
      isInitialized: boolean;
      init?: () => void;
    };
  }
}

const UnicornStudio: React.FC<UnicornStudioProps> = ({
  projectId,
  width = 1440,
  height = 900,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize UnicornStudio if not already initialized
    if (!window.UnicornStudio) {
      window.UnicornStudio = { isInitialized: false };

      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js';
      script.onload = () => {
        if (!window.UnicornStudio.isInitialized && window.UnicornStudio.init) {
          window.UnicornStudio.init();
          window.UnicornStudio.isInitialized = true;
        }
      };

      (document.head || document.body).appendChild(script);
    } else if (!window.UnicornStudio.isInitialized && window.UnicornStudio.init) {
      // If UnicornStudio exists but not initialized, initialize it
      window.UnicornStudio.init();
      window.UnicornStudio.isInitialized = true;
    }

    // Cleanup function
    return () => {
      // Optional: Clean up if needed when component unmounts
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-us-project={projectId}
      style={{ width: `${width}px`, height: `${height}px` }}
      className={className}
    />
  );
};

export default UnicornStudio;
