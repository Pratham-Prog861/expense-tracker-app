import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CATEGORIES } from "../utils/categories";

interface CategoryPickerProps {
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
}

const CategoryPicker: React.FC<CategoryPickerProps> = ({
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategoryId === category.id;
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                isSelected && {
                  backgroundColor: category.color + "20", // Add some transparency
                  borderColor: category.color,
                },
              ]}
              onPress={() => onSelectCategory(category.id)}
              activeOpacity={0.7}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: isSelected ? category.color : "#F1F3F5" },
                ]}
              >
                <Text style={styles.icon}>{category.icon}</Text>
              </View>
              <Text
                style={[
                  styles.categoryName,
                  isSelected && { color: category.color, fontWeight: "700" },
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  scrollContent: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  categoryItem: {
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "transparent",
    minWidth: 90,
    backgroundColor: "#fff",
    // Shadow for unselected items
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 13,
    color: "#495057",
    fontWeight: "500",
  },
});

export default CategoryPicker;
