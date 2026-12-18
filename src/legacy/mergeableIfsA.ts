export function mergeableIfsA(flagA: boolean, flagB: boolean): number {
  if (flagA) {
    if (flagB) {
      return 1;
    }
  }
  return 0;
}
