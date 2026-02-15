import { Dimensions, StyleSheet, Text, View } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { Budget, Expense } from "../types";
import { getCategoryById } from "../utils/categories";

interface SummaryCardProps {
  expenses: Expense[];
  budgets: Budget[];
}

const screenWidth = Dimensions.get("window").width;

export default function SummaryCard({ expenses, budgets }: SummaryCardProps) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryTotals = expenses.reduce(
    (acc: { [key: string]: number }, expense) => {
      if (!acc[expense.categoryId]) {
        acc[expense.categoryId] = 0;
      }
      acc[expense.categoryId] += expense.amount;
      return acc;
    },
    {},
  );

  const chartData = Object.entries(categoryTotals).map(
    ([categoryId, amount]) => {
      const category = getCategoryById(categoryId);
      return {
        name: category.name,
        population: amount,
        color: category.color,
        legendFontColor: "#fff",
        legendFontSize: 12,
      };
    },
  );

  const sortedCategories = (
    Object.entries(categoryTotals) as [string, number][]
  )
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Total Spending</Text>
      <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>

      {chartData.length > 0 && (
        <View style={styles.chartContainer}>
          <PieChart
            data={chartData}
            width={screenWidth - 88}
            height={180}
            chartConfig={{
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
            hasLegend={true}
          />
        </View>
      )}

      {sortedCategories.length > 0 && (
        <View style={styles.topCategories}>
          <Text style={styles.subtitle}>Top Categories</Text>
          {sortedCategories.map(([categoryId, amount]) => {
            const category = getCategoryById(categoryId);
            const percentage = ((amount / total) * 100).toFixed(0);
            const budget = budgets.find((b) => b.categoryId === categoryId);

            return (
              <View key={categoryId}>
                <View style={styles.categoryRow}>
                  <View style={styles.categoryInfo}>
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text style={styles.categoryName}>{category.name}</Text>
                  </View>
                  <View style={styles.categoryAmount}>
                    <Text style={styles.amount}>₹{amount.toFixed(2)}</Text>
                    <Text style={styles.percentage}>{percentage}%</Text>
                  </View>
                </View>
                {budget && (
                  <View style={styles.progressBarContainer}>
                    <View
                      style={[
                        styles.progressBar,
                        {
                          width: `${Math.min((amount / budget.amount) * 100, 100)}%`,
                          backgroundColor:
                            amount / budget.amount > 1 ? "#E74C3C" : "#2ECC71",
                        },
                      ]}
                    />
                    <Text style={styles.budgetText}>
                      Limit: ₹{budget.amount}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#3498DB",
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 40,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 24,
  },
  chartContainer: {
    alignItems: "center",
    marginVertical: 16,
  },
  topCategories: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.2)",
    paddingTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 12,
    fontWeight: "600",
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  categoryName: {
    fontSize: 15,
    color: "#fff",
    fontWeight: "500",
  },
  categoryAmount: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  percentage: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    marginTop: 4,
    marginBottom: 8,
    overflow: "visible",
  },
  progressBar: {
    height: "100%",
    borderRadius: 2,
  },
  budgetText: {
    fontSize: 10,
    color: "rgba(255, 255, 255, 0.6)",
    marginTop: 2,
    textAlign: "right",
  },
});
