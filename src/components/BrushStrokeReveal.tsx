import type {ReactNode} from 'react';

interface BrushStrokeRevealProps {
  children: ReactNode;
  index?: number;
  className?: string;
}

export function BrushStrokeReveal({
  children,
  className = '',
}: BrushStrokeRevealProps) {
  return <div className={className}>{children}</div>;
}
