export const X_LIMIT = 8;
export const INITIAL_RADIUS = 1;

export function heatKernel(x, t, kappa) {
  const spread = kappa * t;
  return Math.exp(-x * x / (4 * spread)) / Math.sqrt(4 * Math.PI * spread);
}

export function heatSigma(t, kappa) {
  return Math.sqrt(2 * kappa * t);
}

export function bump(x) {
  return Math.max(0, 1 - x * x) ** 3;
}

function bumpIntegral(x) {
  const y = Math.max(-INITIAL_RADIUS, Math.min(INITIAL_RADIUS, x));
  return y - y ** 3 + 3 * y ** 5 / 5 - y ** 7 / 7;
}

export function waveSolution(x, t, c, initial) {
  const distance = c * t;
  const left = x - distance;
  const right = x + distance;
  if (initial === 'velocity') return (bumpIntegral(right) - bumpIntegral(left)) / (2 * c);
  return (bump(left) + bump(right)) / 2;
}
