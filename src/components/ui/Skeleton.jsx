import { memo } from 'react';
import { cn } from '../../utils/cn';

const Skeleton = memo(function Skeleton({ className, style }) {
  return (
    <div
      className={cn('skeleton rounded', className)}
      style={style}
      aria-hidden="true"
    />
  );
});

export default Skeleton;
