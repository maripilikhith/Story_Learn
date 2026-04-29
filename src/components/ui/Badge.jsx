import { memo } from 'react';
import { cn } from '../../utils/cn';

const VARIANTS = {
  red: 'bg-red-600 text-white',
  gray: 'bg-white/10 text-white/70',
  green: 'bg-emerald-600 text-white',
  yellow: 'bg-yellow-500 text-black',
};

const Badge = memo(function Badge({ children, variant = 'red', className }) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded',
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  );
});

export default Badge;
