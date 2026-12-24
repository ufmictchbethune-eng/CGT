import React, { useEffect, useRef } from 'react';

interface AnalyticsProps {
  code?: string;
}

const Analytics: React.FC<AnalyticsProps> = ({ code }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!code || !containerRef.current) return;

    // Clear previous
    containerRef.current.innerHTML = '';

    // Create a contextual fragment so scripts get executed
    try {
      const fragment = document.createRange().createContextualFragment(code);
      containerRef.current.appendChild(fragment);
    } catch (e) {
      console.error("Failed to inject analytics code:", e);
    }
  }, [code]);

  return <div ref={containerRef} style={{ display: 'none' }} />;
};

export default Analytics;
