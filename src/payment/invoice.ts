export interface Invoice {
  id: string;
  amount: number;
}

export function createInvoice(id: string, amount: number): Invoice {
  return {id, amount};
}
