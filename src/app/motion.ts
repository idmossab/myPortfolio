// The easing curve used by every motion animation: starts fast, settles gently.
export const easeOut = [0.22, 1, 0.36, 1] as const;

// True when the visitor asked the system for less motion (also true where the check is unsupported).
export const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? true;
