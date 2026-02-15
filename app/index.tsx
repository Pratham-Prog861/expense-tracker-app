import { useEffect, useState } from "react";
import {
  FlatList,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AddExpenseModal from "../components/AddExpenseModal";
import BudgetModal from "../components/BudgetModal";
import ExpenseItem from "../components/ExpenseItem";
import SummaryCard from "../components/SummaryCard";
import { Budget, Expense } from "../types";
import {
  loadBudgets,
  loadExpenses,
  saveBudgets,
  saveExpenses,
} from "../utils/storage";

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [filter, setFilter] = useState<"week" | "month" | "all">("all");
  const [modalVisible, setModalVisible] = useState(false);
  const [budgetModalVisible, setBudgetModalVisible] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [loadedExpenses, loadedBudgets] = await Promise.all([
      loadExpenses(),
      loadBudgets(),
    ]);
    setExpenses(loadedExpenses);
    setBudgets(loadedBudgets);
  };

  const handleSaveBudgets = async (updatedBudgets: Budget[]) => {
    setBudgets(updatedBudgets);
    await saveBudgets(updatedBudgets);
  };

  const handleAddExpense = async (expense: Expense) => {
    let updatedExpenses;
    if (editingExpense) {
      updatedExpenses = expenses.map((e) =>
        e.id === expense.id ? expense : e,
      );
    } else {
      updatedExpenses = [expense, ...expenses];
    }
    setExpenses(updatedExpenses);
    await saveExpenses(updatedExpenses);
    setEditingExpense(null);
  };

  const handleDeleteExpense = async (id: string) => {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);
    setExpenses(updatedExpenses);
    await saveExpenses(updatedExpenses);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setModalVisible(true);
  };

  const getFilteredExpenses = () => {
    if (filter === "all") return expenses;

    const now = new Date();
    const filterDate = new Date();

    if (filter === "week") {
      filterDate.setDate(now.getDate() - 7);
    } else if (filter === "month") {
      filterDate.setMonth(now.getMonth() - 1);
    }

    return expenses.filter((expense) => new Date(expense.date) >= filterDate);
  };

  const filteredExpenses = getFilteredExpenses();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.headerTitle}>Expense Tracker</Text>
          <TouchableOpacity
            style={styles.budgetButton}
            onPress={() => setBudgetModalVisible(true)}
          >
            <Text style={styles.budgetButtonText}>Set Budgets</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.filterContainer}>
          {(["all", "week", "month"] as const).map((f) => (
            <TouchableOpacity
              key={f}
              style={[
                styles.filterButton,
                filter === f && styles.filterButtonActive,
              ]}
              onPress={() => setFilter(f)}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === f && styles.filterTextActive,
                ]}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <SummaryCard expenses={filteredExpenses} budgets={budgets} />
        }
        renderItem={({ item }) => (
          <ExpenseItem
            expense={item}
            onDelete={handleDeleteExpense}
            onLongPress={handleEditExpense}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>💰</Text>
            <Text style={styles.emptyText}>No expenses found</Text>
            <Text style={styles.emptySubtext}>
              Try changing the filter or add a new expense
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => {
          setEditingExpense(null);
          setModalVisible(true);
        }}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <AddExpenseModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingExpense(null);
        }}
        onAdd={handleAddExpense}
        initialExpense={editingExpense}
      />

      <BudgetModal
        visible={budgetModalVisible}
        onClose={() => setBudgetModalVisible(false)}
        onSave={handleSaveBudgets}
        initialBudgets={budgets}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === "android" ? 40 : 20,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  budgetButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#EBFBEE",
  },
  budgetButtonText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#2ECC71",
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F1F3F5",
  },
  filterButtonActive: {
    backgroundColor: "#3498DB",
  },
  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#495057",
  },
  filterTextActive: {
    color: "#fff",
  },
  listContent: {
    padding: 20,
    paddingTop: 10,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#3498DB",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "300",
  },
});
