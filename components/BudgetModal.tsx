import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Budget } from "../types";
import { CATEGORIES } from "../utils/categories";

interface BudgetModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (budgets: Budget[]) => void;
  initialBudgets: Budget[];
}

export default function BudgetModal({
  visible,
  onClose,
  onSave,
  initialBudgets,
}: BudgetModalProps) {
  const [budgetValues, setBudgetValues] = useState<{ [key: string]: string }>(
    {},
  );

  useEffect(() => {
    const values: { [key: string]: string } = {};
    CATEGORIES.forEach((cat) => {
      const budget = initialBudgets.find((b) => b.categoryId === cat.id);
      values[cat.id] = budget ? budget.amount.toString() : "";
    });
    setBudgetValues(values);
  }, [initialBudgets, visible]);

  const handleSave = () => {
    const updatedBudgets: Budget[] = Object.entries(budgetValues)
      .filter(([, val]) => val && parseFloat(val) > 0)
      .map(([categoryId, val]) => ({
        categoryId,
        amount: parseFloat(val),
      }));

    onSave(updatedBudgets);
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
            <Text style={styles.title}>Set Monthly Budgets</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollArea}>
            {CATEGORIES.map((category) => (
              <View key={category.id} style={styles.budgetRow}>
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: category.color },
                  ]}
                >
                  <Text style={styles.icon}>{category.icon}</Text>
                </View>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>{category.name}</Text>
                  <Text style={styles.categorySubtitle}>Monthly Limit</Text>
                </View>
                <View style={styles.inputContainer}>
                  <Text style={styles.currency}>₹</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0"
                    keyboardType="numeric"
                    value={budgetValues[category.id] || ""}
                    onChangeText={(text) =>
                      setBudgetValues((prev) => ({
                        ...prev,
                        [category.id]: text,
                      }))
                    }
                  />
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Budgets</Text>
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
    height: "80%",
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
    fontSize: 22,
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
  scrollArea: {
    flex: 1,
  },
  budgetRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
  },
  categorySubtitle: {
    fontSize: 12,
    color: "#ADB5BD",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    paddingHorizontal: 12,
    width: 100,
  },
  currency: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ADB5BD",
    marginRight: 4,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A1A",
  },
  buttonContainer: {
    marginTop: 24,
    paddingBottom: Platform.OS === "ios" ? 20 : 0,
  },
  saveButton: {
    backgroundColor: "#2ECC71",
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#2ECC71",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
});
