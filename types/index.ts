export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type Expense = {
  id: string;
  amount: number;
  date: string;
  categoryId: string;
  description?: string;
};

export type Budget = {
  categoryId: string;
  amount: number;
};
