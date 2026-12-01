/**
 * Single source of truth for public product-count claims.
 * Algorithms = numbered Jyotish calculation inventory (REVERSE_ENGINEERED_ALGORITHMS.md #1–#294).
 * Calculators = user-facing tool pages listed on /tools (including Hora).
 */
export const ALGORITHM_COUNT = 294;
export const CALCULATOR_COUNT = 46;

export const PRODUCT_COUNT_COPY = {
  algorithmsShort: `${ALGORITHM_COUNT} Jyotish algorithms`,
  algorithmsAcrossCalculators: `${ALGORITHM_COUNT} Jyotish algorithms across ${CALCULATOR_COUNT} calculators`,
  calculatorsShort: `${CALCULATOR_COUNT} free calculators`,
} as const;
