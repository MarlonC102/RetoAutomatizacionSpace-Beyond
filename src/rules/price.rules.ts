export function ensureValidPriceRange(min: number, max: number): void {
  if (Number.isNaN(min) || Number.isNaN(max)) {
    throw new Error(`Price range must be numeric. Received min=${min} max=${max}`);
  }
  if (min < 0 || max < 0) {
    throw new Error(`Price range must be >= 0. Received min=${min} max=${max}`);
  }
  if (min > max) {
    throw new Error(`Price range invalid: min (${min}) > max (${max})`);
  }
}
