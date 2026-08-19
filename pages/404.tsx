import Link from 'next/link';
import { FC, useState, useEffect, useRef } from 'react';

const Page404: FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [textPosition, setTextPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!textRef.current || !containerRef.current || !isHovering) return;

    const textRect = textRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const textCenterX = textRect.left + textRect.width / 2;
    const textCenterY = textRect.top + textRect.height / 2;

    const distanceX = mousePosition.x - textCenterX;
    const distanceY = mousePosition.y - textCenterY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    // Only move if cursor is within 100px of the text
    if (distance < 100) {
      const moveX = (distanceX / distance) * 50;
      const moveY = (distanceY / distance) * 50;

      // Calculate new position within container bounds
      const newX = Math.max(-50, Math.min(50, -moveX));
      const newY = Math.max(-50, Math.min(50, -moveY));

      setTextPosition({ x: newX, y: newY });
    } else {
      // Gradually return to center
      setTextPosition(prev => ({
        x: prev.x * 0.9,
        y: prev.y * 0.9
      }));
    }
  }, [mousePosition, isHovering]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center h-screen relative overflow-hidden "
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="text-center text-4xl font-bold  mb-8">
        <h1 className="animate-pulse">404</h1>
        <p className="text-xl mt-2 opacity-80">Page Not Found</p>
      </div>

      <div
        ref={textRef}
        className="relative transition-transform duration-200 ease-out"
        style={{
          transform: `translate(${textPosition.x}px, ${textPosition.y}px)`,
        }}
      >
        <Link
          href="/"
          className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-bounce"
        >
          Go back to home
        </Link>
      </div>

      {/* Fun floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-60 animate-ping"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 2) * 40}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + i * 0.5}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Page404;