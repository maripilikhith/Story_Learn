/**
 * cn — className merger utility.
 * Filters falsy values and joins remaining class strings with a space.
 * Usage: cn('base-class', condition && 'conditional-class', 'another-class')
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
