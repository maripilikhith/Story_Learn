/**
 * cn — className merger utility (like clsx/cx).
 * Filters out falsy values and joins with space.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
