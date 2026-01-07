import { useEffect, useRef } from 'react';

const AnimatedSevaFi = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create animated text
    const text = 'SevaFi';
    const letters = text.split('');

    // Clear container
    container.innerHTML = '';

    // Create style element for animations
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      @keyframes glow {
        0%, 100% { text-shadow: 0 0 10px rgba(179, 55, 242, 0.5), 0 0 20px rgba(255, 0, 110, 0.3); }
        50% { text-shadow: 0 0 20px rgba(179, 55, 242, 0.8), 0 0 40px rgba(255, 0, 110, 0.6); }
      }
      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animated-letter {
        display: inline-block;
        animation: slideIn 0.6s ease-out forwards, float 3s ease-in-out infinite, glow 2s ease-in-out infinite;
        font-weight: 900;
        font-size: inherit;
        background: linear-gradient(135deg, #b537f2 0%, #ff006e 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    `;
    document.head.appendChild(style);

    // Create animated letters
    letters.forEach((letter, index) => {
      const span = document.createElement('span');
      span.className = 'animated-letter';
      span.textContent = letter;
      span.style.animationDelay = `${index * 0.1}s`;
      container.appendChild(span);
    });

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="text-6xl md:text-8xl font-black tracking-wider"
      style={{
        letterSpacing: '0.05em',
      }}
    />
  );
};

export default AnimatedSevaFi;
