import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Expense } from "../types";
import { getCategoryById } from "../utils/categories";

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
  onLongPress: (expense: Expense) => void;
}

export default function ExpenseItem({
  expense,
  onDelete,
  onLongPress,
}: ExpenseItemProps) {
  const category = getCategoryById(expense.categoryId);
  const date = new Date(expense.date);

  return (
    <TouchableOpacity
      onLongPress={() => onLongPress(expense)}
      activeOpacity={0.7}
      delayLongPress={500}
    >
      <View style={styles.container}>
        <View style={styles.leftSection}>
          <View
            style={[styles.iconContainer, { backgroundColor: category.color }]}
          >
            <Text style={styles.icon}>{category.icon}</Text>
          </View>
          <View style={styles.details}>
            <Text style={styles.category}>{category.name}</Text>
            {expense.description && (
              <Text style={styles.description} numberOfLines={1}>
                {expense.description}
              </Text>
            )}
            <Text style={styles.date}>
              {date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.amount}>₹{expense.amount.toFixed(2)}</Text>
          <TouchableOpacity
            onPress={() => onDelete(expense.id)}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteText}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  details: {
    flex: 1,
  },
  category: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    color: "#7F8C8D",
    marginBottom: 4,
    fontStyle: "italic",
  },
  date: {
    fontSize: 11,
    color: "#BDC3C7",
  },
  rightSection: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2C3E50",
    marginBottom: 4,
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    color: "#E74C3C",
    fontSize: 18,
    fontWeight: "bold",
  },
});
