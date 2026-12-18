export function unusedLocalA(input: number): number {
  const deadValue = input * 3;
  return input + 1;
}
