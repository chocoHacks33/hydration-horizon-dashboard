export function freeVolume(entries) {
  const volume = entries.filter(e => e.caffeineMg === 0)
    .reduce((sum, e) => sum + e.amountMl, 0);
  return volume + " ml caffeine-free";
}
