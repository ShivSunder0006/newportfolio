import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.2 });
  const ringY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.2 });

  // Only for precise pointers (mouse), not touch devices
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('hide-native-cursor');

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e) => setIsHovering(!!e.target.closest?.('a, button, input, textarea, [role="button"]'));

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      document.documentElement.classList.remove('hide-native-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full pointer-events-none z-[9999] border-2 border-neon-cyan bg-transparent mix-blend-screen"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: isHovering ? 2.5 : 1, backgroundColor: isHovering ? 'rgba(56, 189, 248, 0.2)' : 'rgba(56, 189, 248, 0)' }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full pointer-events-none z-[10000] bg-neon-cyan shadow-[0_0_10px_rgba(56,189,248,0.8)]"
        style={{ x, y }}
        animate={{ scale: isHovering ? 0 : 1 }}
      />
    </>
  );
};

export default CustomCursor;
