export function medianServing(entries) {
  if (!entries.length) return "No entries";
  const sizes = entries.map(entry => entry.amountMl).sort((a, b) => a - b);
  const middle = Math.floor(sizes.length / 2);
  const median = sizes.length % 2 ? sizes[middle] : (sizes[middle - 1] + sizes[middle]) / 2;
  return "Median serving: " + median + " ml";
}
