/**
 * Utility to simulate network delay for API calls.
 */
export const simulateDelay = (ms: number = 1200): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
