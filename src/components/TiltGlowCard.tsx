import type { ReactNode } from 'react';

interface TiltGlowCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Architectural flat container adhering to a two-level depth limit:
 * restrained surface, 1px hairline border that answers cleanly on hover, no tilt or neon glow.
 */
export function TiltGlowCard({ children, className = '' }: TiltGlowCardProps) {
  return (
    <div
      className={`rounded-xl bg-[#111316] border border-[#F4F2ED]/10 transition-colors duration-200 hover:border-[#F4F2ED]/24 ${className}`}
    >
      {children}
    </div>
  );
}

export default TiltGlowCard;
