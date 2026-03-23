import { Ionicons } from "@expo/vector-icons";
import {
  FlatList,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const apbTeal = "#1A8F7F";
const apbLightTeal = "#43A08E";
const apbBackground = "#F5F8F7";

const TRANSACTION_DATA = [
  {
    title: "Today",
    data: [
      {
        id: "1",
        title: "Apple Store",
        amount: "-129.00",
        date: "09:45 AM",
        type: "expense",
        category: "Shopping",
        icon: "bag-handle",
        currency: "USD",
      },
      {
        id: "2",
        title: "Salary Deposit",
        amount: "+4,500.00",
        date: "08:00 AM",
        type: "income",
        category: "Salary",
        icon: "wallet",
        currency: "USD",
      },
    ],
  },
  {
    title: "Yesterday",
    data: [
      {
        id: "3",
        title: "Starbucks Coffee",
        amount: "-5.50",
        date: "04:20 PM",
        type: "expense",
        category: "Food & Drink",
        icon: "cafe",
        currency: "USD",
      },
      {
        id: "4",
        title: "Transfer to Mom",
        amount: "-500,000",
        date: "11:30 AM",
        type: "expense",
        category: "Transfer",
        icon: "send",
        currency: "LAK",
      },
    ],
  },
  {
    title: "March 20, 2026",
    data: [
      {
        id: "5",
        title: "Phonethip Mart",
        amount: "-125,000",
        date: "07:15 PM",
        type: "expense",
        category: "Groceries",
        icon: "cart",
        currency: "LAK",
      },
      {
        id: "6",
        title: "Freelance Project",
        amount: "+1,200.00",
        date: "02:00 PM",
        type: "income",
        category: "Work",
        icon: "briefcase",
        currency: "USD",
      },
    ],
  },
];

export default function HistoryScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <View>
          <ThemedText style={styles.title}>History</ThemedText>
          <ThemedText style={styles.subtitle}>Recent Transactions</ThemedText>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="search" size={22} color={apbTeal} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="filter" size={22} color={apbTeal} />
          </TouchableOpacity>
        </View>
      </View>

      <SectionList
        sections={TRANSACTION_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.7} style={styles.transactionCard}>
            <View style={styles.cardLeft}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: item.type === "income" ? "#EBF7F5" : "#FFF5F5" },
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={24}
                  color={item.type === "income" ? apbTeal : "#FF5252"}
                />
              </View>
              <View style={styles.details}>
                <ThemedText style={styles.transactionTitle}>{item.title}</ThemedText>
                <ThemedText style={styles.category}>{item.category} • {item.date}</ThemedText>
              </View>
            </View>
            <View style={styles.cardRight}>
              <ThemedText
                style={[
                  styles.amount,
                  { color: item.type === "income" ? apbTeal : "#FF5252" },
                ]}
              >
                {item.amount}
              </ThemedText>
              <ThemedText style={styles.currency}>{item.currency}</ThemedText>
            </View>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <ThemedText style={styles.sectionHeader}>{title}</ThemedText>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: apbBackground,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2C3E50",
  },
  subtitle: {
    fontSize: 14,
    color: "#7F8C8D",
    fontWeight: "600",
    marginTop: -2,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "800",
    color: "#95A5A6",
    marginTop: 25,
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  transactionCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 15,
    elevation: 2,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  details: {
    gap: 2,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#2C3E50",
  },
  category: {
    fontSize: 12,
    color: "#95A5A6",
    fontWeight: "600",
  },
  cardRight: {
    alignItems: "flex-end",
    gap: 2,
  },
  amount: {
    fontSize: 17,
    fontWeight: "900",
  },
  currency: {
    fontSize: 10,
    color: "#BDC3C7",
    fontWeight: "800",
  },
});
