# 💰 Expense Tracker

A premium, feature-rich Expense Tracker built with **React Native (Expo)**. Track your spending, set budgets, and visualize your finances with ease.

## ✨ Features

- **📊 Visual Analytics**: Integrated Pie Charts providing a detailed breakdown of your expenses by category.
- **🎯 Budget Management**: Set monthly budget limits per category with visual progress bars and overspending alerts (turns red when limit exceeded).
- **📅 Smart Filtering**: Quickly filter your transactions by **Week**, **Month**, or view your entire history.
- **📝 Detailed Transactions**: Support for optional notes/descriptions for every expense.
- **✏️ Easy Management**: Long-press any transaction to edit details. Simple swipe-to-delete logic.
- **💎 Premium UI**: Modern, glassmorphism-inspired design with smooth animations and a curated color palette.
- **🔒 Persistent Storage**: All data is saved locally on your device using `AsyncStorage`.
- **🛡️ Type Safe**: Built with TypeScript for a robust and maintainable codebase.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm or yarn
- Expo Go (on your mobile device) or an Emulator

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the project:

   ```bash
   npx expo start
   ```

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Charts**: [React Native Chart Kit](https://github.com/indiespirit/react-native-chart-kit)
- **Storage**: [Async Storage](https://react-native-async-storage.github.io/async-storage/)
- **Icons**: [@expo/vector-icons](https://docs.expo.dev/guides/icons/)
- **Styling**: Native StyleSheet with Premium Design Patterns

## 📂 Project Structure

- `/app`: Application routes and main entry point.
- `/components`: Reusable UI components (Modals, Icons, List Items).
- `/utils`: Utility functions (Storage logic, Category definitions).
- `/types`: TypeScript type definitions.

---

Built with ❤️ by Pratham
