export function highComplexityA(a: boolean, b: boolean, c: boolean, d: boolean, e: boolean): number {
  let total = 0;
  if (a) {
    if (b) {
      if (c) {
        if (d) {
          if (e) {
            total += 1;
          } else {
            total += 2;
          }
        } else {
          total += 3;
        }
      } else {
        total += 4;
      }
    } else {
      total += 5;
    }
  } else {
    total += 6;
  }
  if (a && b || c) {
    total += 10;
  }
  if (d && e) {
    total += 20;
  }
  return total;
}
