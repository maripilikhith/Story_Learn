import { memo } from 'react';
import { cn } from '../../utils/cn';

const VARIANTS = {
  primary: 'bg-white text-black hover:bg-gray-100 hover:scale-[1.02] shadow-lg hover:shadow-white/20',
  ghost: 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm border border-white/10',
  red: 'bg-red-600 text-white hover:bg-red-500 hover:scale-[1.02] shadow-lg hover:shadow-red-500/30',
  outline: 'border border-white/40 text-white hover:bg-white/10',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3 text-base gap-2.5',
};

const Button = memo(function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold rounded-md',
        'transition-all duration-200 ease-out cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500',
        'active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
});

export default Button;
