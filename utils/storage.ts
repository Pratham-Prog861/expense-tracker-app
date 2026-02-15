import AsyncStorage from "@react-native-async-storage/async-storage";
import { Budget, Expense } from "../types";

const STORAGE_KEY = "@expenses";
const BUDGET_KEY = "@budgets";

export const saveExpenses = async (expenses: Expense[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error("Error saving expenses:", error);
  }
};

export const loadExpenses = async (): Promise<Expense[]> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading expenses:", error);
    return [];
  }
};

export const saveBudgets = async (budgets: Budget[]) => {
  try {
    await AsyncStorage.setItem(BUDGET_KEY, JSON.stringify(budgets));
  } catch (error) {
    console.error("Error saving budgets:", error);
  }
};

export const loadBudgets = async (): Promise<Budget[]> => {
  try {
    const data = await AsyncStorage.getItem(BUDGET_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading budgets:", error);
    return [];
  }
};
