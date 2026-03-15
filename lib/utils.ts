/**
 * Merge class names. Use for conditional or composed Tailwind classes.
 * Add clsx or tailwind-merge for more complex cases.
 */
export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}
