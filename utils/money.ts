/** Reads the first "$12.34" amount in a string and returns it in cents, avoiding float errors. */
export function toCents(text: string): number {
  const match = /\$(\d+(?:\.\d{1,2})?)/.exec(text);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Math.round(Number(match[1]) * 100);
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
