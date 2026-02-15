import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Expense } from "../types";
import CategoryPicker from "./CategoryPicker";

interface AddExpenseModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (expense: Expense) => void;
  initialExpense?: Expense | null;
}

export default function AddExpenseModal({
  visible,
  onClose,
  onAdd,
  initialExpense,
}: AddExpenseModalProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("food");

  useEffect(() => {
    if (initialExpense) {
      setAmount(initialExpense.amount.toString());
      setDescription(initialExpense.description || "");
      setSelectedCategory(initialExpense.categoryId);
    } else {
      setAmount("");
      setDescription("");
      setSelectedCategory("food");
    }
  }, [initialExpense, visible]);

  const handleAdd = () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const expense: Expense = {
      id: initialExpense?.id || Date.now().toString(),
      amount: parseFloat(amount),
      categoryId: selectedCategory,
      date: initialExpense?.date || new Date().toISOString(),
      description: description.trim() || undefined,
    };

    onAdd(expense);
    setAmount("");
    setDescription("");
    setSelectedCategory("food");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalOverlay}
      >
        <TouchableOpacity
          style={styles.dismissOverlay}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.title}>
              {initialExpense ? "Edit Expense" : "Add Expense"}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Amount</Text>
            <View style={styles.amountInputContainer}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                keyboardType="decimal-pad"
                value={amount}
                onChangeText={setAmount}
                autoFocus={!initialExpense}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Notes</Text>
            <TextInput
              style={styles.noteInput}
              placeholder="What was this for? (optional)"
              value={description}
              onChangeText={setDescription}
              multiline
            />
          </View>

          <Text style={styles.label}>Select Category</Text>
          <CategoryPicker
            selectedCategoryId={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
              <Text style={styles.addButtonText}>
                {initialExpense ? "Save Changes" : "Add Expense"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  dismissOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 40 : 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F1F3F5",
    justifyContent: "center",
    alignItems: "center",
  },
  closeButtonText: {
    fontSize: 14,
    color: "#495057",
    fontWeight: "700",
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ADB5BD",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 2,
    borderBottomColor: "#E9ECEF",
    paddingBottom: 8,
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1A1A1A",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 40,
    fontWeight: "700",
    color: "#1A1A1A",
    padding: 0,
  },
  noteInput: {
    backgroundColor: "#F8F9FA",
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: "#2C3E50",
    minHeight: 80,
    textAlignVertical: "top",
  },
  buttonContainer: {
    marginTop: 32,
  },
  addButton: {
    backgroundColor: "#3498DB",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#3498DB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
});
