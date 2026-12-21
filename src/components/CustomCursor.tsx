import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, input, select, textarea, [data-cursor="interactive"]');
      setHoveringInteractive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hoveringInteractive ? 42 : 24,
          height: hoveringInteractive ? 42 : 24,
          borderColor: hoveringInteractive ? 'rgba(199, 255, 62, 0.85)' : 'rgba(255, 255, 255, 0.35)',
          backgroundColor: hoveringInteractive ? 'rgba(199, 255, 62, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden rounded-full border md:block"
      />
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="pointer-events-none fixed left-0 top-0 z-[81] hidden h-1.5 w-1.5 rounded-full bg-[#C7FF3E] md:block"
      />
    </>
  );
}
