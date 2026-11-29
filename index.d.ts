/** Formats a taka amount with lakh grouping, or returns null for invalid input. */
export function formatBDT(
  input: unknown,
  options?: { digits?: 'english' | 'bangla' },
): string | null;

/** Reads a taka amount as a number, or returns null for invalid input or precision loss. */
export function parseBDT(input: unknown): number | null;
