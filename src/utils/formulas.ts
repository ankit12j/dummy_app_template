export function calculateEffort(
  count: number,
  hoursPerItem = 2,
): number {
  return count * hoursPerItem;
}
