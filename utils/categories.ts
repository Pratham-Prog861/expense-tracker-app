import { Category } from "../types";

export const CATEGORIES: Category[] = [
  { id: "food", name: "Food", icon: "🍔", color: "#FF6B6B" },
  { id: "transport", name: "Transport", icon: "🚗", color: "#4ECDC4" },
  { id: "entertainment", name: "Entertainment", icon: "🎬", color: "#45B7D1" },
  { id: "shopping", name: "Shopping", icon: "🛍️", color: "#FFA07A" },
  { id: "bills", name: "Bills", icon: "💡", color: "#98D8C8" },
  { id: "health", name: "Health", icon: "⚕️", color: "#F7DC6F" },
  { id: "other", name: "Other", icon: "📦", color: "#B19CD9" },
];

export const getCategoryById = (id: string): Category => {
  return (
    CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[CATEGORIES.length - 1]
  );
};
