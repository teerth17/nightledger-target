function helperWithUnusedParam(label: string): number {
  return 1;
}

export function callHelperWithUnusedParam(): number {
  return helperWithUnusedParam('unused-label');
}
