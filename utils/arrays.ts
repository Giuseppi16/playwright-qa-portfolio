/** Sorted copy, for comparing lists where the site does not specify an order. */
export function sorted(values: readonly string[]): string[] {
  return [...values].sort();
}
