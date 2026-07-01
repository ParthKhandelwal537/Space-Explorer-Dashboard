import { useEffect, useRef } from 'react';

/**
 * Animated star field canvas rendered in a fixed background layer.
 */
export default function StarField() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const starCount = 180;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div');
      const size = Math.random() * 2.5 + 0.5;
      const opacity = Math.random() * 0.7 + 0.2;
      const duration = Math.random() * 4 + 2;
      const delay = Math.random() * 5;

      star.className = 'star';
      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${opacity};
        --duration: ${duration}s;
        --delay: ${delay}s;
      `;
      fragment.appendChild(star);
    }

    container.appendChild(fragment);
    return () => { container.innerHTML = ''; };
  }, []);

  return <div ref={containerRef} className="star-field" aria-hidden="true" />;
}
