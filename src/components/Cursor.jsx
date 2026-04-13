import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [clickOrigin, setClickOrigin] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [transitionState, setTransitionState] = useState('idle'); // 'idle' | 'locking' | 'sweeping'
  const transitionRef = useRef('idle');

  useEffect(() => {
    const mouseMove = (e) => {
        if (transitionRef.current === 'idle') {
            setMousePosition({ x: e.clientX, y: e.clientY });
        }
    };
    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);
    
    const handleZoom = (e) => {
        // Capture specific click coordinates if provided, else use current mouse position
        const x = e.detail?.x !== undefined ? e.detail.x : mousePosition.x;
        const y = e.detail?.y !== undefined ? e.detail.y : mousePosition.y;
        
        transitionRef.current = 'locking';
        setTransitionState('locking');
        setMousePosition({ x, y });
        setClickOrigin({ x, y });
        
        setTimeout(() => {
            transitionRef.current = 'sweeping';
            setTransitionState('sweeping');
        }, 500); // 0.5s for the lock-on animation
    };
    
    const handleReset = () => {
        transitionRef.current = 'idle';
        setTransitionState('idle');
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);
    window.addEventListener("cursor-zoom", handleZoom);
    window.addEventListener("cursor-reset", handleReset);

    const handleMouseOver = (e) => {
        if (e.target.tagName.toLowerCase() === 'a' || 
            e.target.tagName.toLowerCase() === 'button' ||
            e.target.closest('a') || e.target.closest('button') || e.target.closest('.tilt-card') || e.target.closest('.card') || e.target.closest('.news-item') || e.target.closest('.supply-crate')) {
            setIsHovering(true);
        } else {
            setIsHovering(false);
        }
    };
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
      window.removeEventListener("cursor-zoom", handleZoom);
      window.removeEventListener("cursor-reset", handleReset);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mousePosition.x, mousePosition.y]);

  const isLocking = transitionState === 'locking' || transitionState === 'sweeping';
  const isSweeping = transitionState === 'sweeping';

  return (
    <>
      {/* Responsive Crosshair */}
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 999999,
          width: 60, height: 60, mixBlendMode: 'screen',
        }}
        animate={{
          x: mousePosition.x - 30, 
          y: mousePosition.y - 30,
          scale: isLocking ? [1, 5, 0] : isClicking ? 0.7 : isHovering ? 1.4 : 1,
          rotate: isLocking ? 180 : isHovering ? 45 : 0,
          opacity: isSweeping ? 0 : 1
        }}
        transition={{ 
            scale: { duration: isLocking ? 0.5 : 0.3, type: isLocking ? 'tween' : 'spring', bounce: 0.5 },
            rotate: { type: 'spring', stiffness: 200, damping: 15 },
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke={isLocking ? "var(--color-secondary)" : "var(--color-primary)"} strokeWidth="2">
          <circle cx="50" cy="50" r="40" stroke={isLocking ? "var(--color-secondary)" : "rgba(15, 240, 252, 0.4)"} strokeDasharray="5 15" strokeWidth="4" />
          <path d="M50 0 L50 25 M50 75 L50 100 M0 50 L25 50 M75 50 L100 50" strokeWidth="3" />
          <circle cx="50" cy="50" r="3" fill="var(--color-secondary)" stroke="none" />
        </svg>
      </motion.div>

      {/* Cinematic Radial Shutter Blast Door */}
      <motion.div
        style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            pointerEvents: 'none', zIndex: 999998,
            background: '#010102',
            backgroundImage: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%), linear-gradient(rgba(15, 240, 252, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 240, 252, 0.05) 1px, transparent 1px)',
            backgroundSize: '100vw 100vh, 40px 40px, 40px 40px',
            clipPath: `circle(0% at ${clickOrigin.x}px ${clickOrigin.y}px)`,
        }}
        initial={{ clipPath: `circle(0% at ${clickOrigin.x}px ${clickOrigin.y}px)` }}
        animate={{ 
            clipPath: isSweeping 
                ? `circle(150% at ${clickOrigin.x}px ${clickOrigin.y}px)` 
                : `circle(0% at ${clickOrigin.x}px ${clickOrigin.y}px)` 
        }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      >
        <div style={{
            position: 'absolute', inset: 0,
            boxShadow: `inset 0 0 100px rgba(15, 240, 252, ${isSweeping ? 0.8 : 0})`
        }} />
      </motion.div>
    </>
  );
}
