import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, {
  Defs,
  Path,
  Stop,
  LinearGradient as SvgGradient,
} from "react-native-svg";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";

const apbTeal = "#1A8F7F";
const apbLightTeal = "#43A08E";
const apbBackground = "#F5F8F7";
const screenWidth = Dimensions.get("window").width;

const SERVICES = [
  { id: "1", title: "Transfer", icon: "swap-horizontal" },
  { id: "2", title: "Payments", icon: "receipt" },
  { id: "3", title: "Exchange", icon: "logo-usd" },
  { id: "4", title: "Withdraw", icon: "cash-outline" },
  { id: "5", title: "QR Scan", icon: "qr-code" },
  { id: "6", title: "History", icon: "time-outline" },
  { id: "7", title: "Top-up", icon: "phone-portrait-outline" },
  { id: "8", title: "Bills", icon: "document-text-outline" },
  { id: "9", title: "Card", icon: "card-outline" },
];

const CURRENCIES = [
  {
    id: "LAK",
    name: "Lao Kip",
    symbol: "LAK",
    amount: "175,450,000",
    flag: "🇱🇦",
  },
  { id: "THB", name: "Thai Baht", symbol: "THB", amount: "25,400", flag: "🇹🇭" },
  { id: "USD", name: "US Dollar", symbol: "USD", amount: "3,200", flag: "🇺🇸" },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const isDark = colorScheme === "dark";
  const [selectedCur, setSelectedCur] = useState(CURRENCIES[0]);

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* PREMIUM STICKY HEADER AREA */}
        <View style={styles.appHeader}>
          <View style={styles.headerTop}>
            <View style={styles.profileBadge}>
              <Ionicons name="person" size={20} color="#FFF" />
            </View>
            <View>
              <ThemedText style={styles.welcomeText}>
                Sabaidee, John!
              </ThemedText>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionCircle}>
              <Ionicons
                name="notifications-outline"
                size={24}
                color={apbTeal}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          {/* PRIMARY ACCOUNT CARD */}
          <LinearGradient
            colors={[apbTeal, apbLightTeal]}
            style={styles.mainAccountCard}
          >
            <View style={styles.cardTop}>
              <ThemedText style={styles.cardLabel}>
                Available Balance
              </ThemedText>
              <View style={styles.curBadge}>
                <ThemedText style={styles.curBadgeText}>
                  {selectedCur.symbol}
                </ThemedText>
              </View>
            </View>
            <ThemedText style={styles.mainAmount}>
              {selectedCur.amount}
            </ThemedText>
            <View style={styles.cardBottom}>
              <View>
                <ThemedText style={styles.accountOnCard}>
                  A/C 0000200100108241
                </ThemedText>
                <ThemedText style={styles.cardSub}>
                  {selectedCur.name}
                </ThemedText>
              </View>
              <ThemedText style={styles.flagIcon}>
                {selectedCur.flag}
              </ThemedText>
            </View>
          </LinearGradient>

          {/* CURRENCY SELECTOR */}
          <View style={styles.currencyRow}>
            {CURRENCIES.map((cur) => (
              <TouchableOpacity
                key={cur.id}
                onPress={() => setSelectedCur(cur)}
                style={[
                  styles.curBtn,
                  selectedCur.id === cur.id && styles.curBtnActive,
                ]}
              >
                <ThemedText
                  style={[
                    styles.curBtnText,
                    selectedCur.id === cur.id && styles.curBtnTextActive,
                  ]}
                >
                  {cur.symbol}
                </ThemedText>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.addAccountBtn}>
              <Ionicons name="add" size={20} color={apbTeal} />
              <ThemedText style={styles.addBtnText}>Add</ThemedText>
            </TouchableOpacity>
          </View>

          {/* PERFECT CHART SECTION */}
          <View style={styles.chartBox}>
            <View style={styles.chartHeader}>
              <ThemedText style={styles.chartHeading}>
                Monthly Performance
              </ThemedText>
              <View style={styles.percentBadge}>
                <ThemedText style={styles.percentText}>+12.5%</ThemedText>
              </View>
            </View>
            <View style={styles.chartArea}>
              <Svg height="160" width={screenWidth - 80} viewBox="0 0 300 150">
                <Defs>
                  <SvgGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={apbTeal} stopOpacity="0.3" />
                    <Stop offset="1" stopColor={apbTeal} stopOpacity="0" />
                  </SvgGradient>
                </Defs>
                <Path
                  d="M0,130 Q50,110 80,90 T150,50 T220,100 T300,30 L300,150 L0,150 Z"
                  fill="url(#chartGrad)"
                />
                <Path
                  d="M0,130 Q50,110 80,90 T150,50 T220,100 T300,30"
                  fill="none"
                  stroke={apbTeal}
                  strokeWidth="4"
                />
              </Svg>
            </View>
            <View style={styles.chartFooter}>
              <ThemedText style={styles.chartMonth}>JUL</ThemedText>
              <ThemedText style={styles.chartMonth}>AUG</ThemedText>
              <ThemedText style={styles.chartMonth}>SEP</ThemedText>
              <ThemedText style={styles.chartMonth}>OCT</ThemedText>
              <ThemedText style={styles.chartMonth}>NOV</ThemedText>
              <ThemedText style={styles.chartMonth}>DEC</ThemedText>
            </View>
          </View>

          {/* QUICK SERVICES (PERFECT 3-COLUMN GRID x 3 ROWS) */}
          <View style={styles.servicesHeader}>
            <ThemedText style={styles.servicesTitle}>Quick Services</ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.seeAllText}>Manage</ThemedText>
            </TouchableOpacity>
          </View>
          <View style={styles.serviceGrid}>
            {SERVICES.map((serv) => (
              <TouchableOpacity key={serv.id} style={styles.gridCell}>
                <View style={styles.iconContainer}>
                  <Ionicons name={serv.icon as any} size={28} color="#FFF" />
                </View>
                <ThemedText style={styles.iconLabel}>{serv.title}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 2, backgroundColor: apbBackground },
  appHeader: {
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  headerTop: { flexDirection: "row", alignItems: "center", gap: 14 },
  profileBadge: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: apbTeal,
    justifyContent: "center",
    alignItems: "center",
  },
  welcomeText: { fontSize: 18, fontWeight: "900", color: "#2C3E50" },
  accountSub: { fontSize: 12, color: "#95A5A6", fontWeight: "600" },
  accountOnCard: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
    letterSpacing: 0.5,
  },
  headerActions: { flexDirection: "row", gap: 10 },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: apbTeal + "10",
    justifyContent: "center",
    alignItems: "center",
  },

  content: { paddingTop: 25, paddingBottom: 60 },
  mainAccountCard: {
    marginHorizontal: 20,
    padding: 30,
    borderRadius: 36,
    shadowColor: apbTeal,
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
    marginBottom: 25,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  cardLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    fontWeight: "700",
  },
  curBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  curBadgeText: { color: "#FFF", fontWeight: "900", fontSize: 13 },
  mainAmount: { fontSize: 34, fontWeight: "900", color: "#FFF" },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  cardSub: { color: "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: "600" },
  flagIcon: { fontSize: 24 },

  currencyRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 35,
    alignItems: "center",
  },
  curBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
  },
  curBtnActive: { backgroundColor: apbTeal, borderColor: apbTeal },
  curBtnText: { fontSize: 13, fontWeight: "800", color: "#7F8C8D" },
  curBtnTextActive: { color: "#FFF" },
  addAccountBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginLeft: 5,
  },
  addBtnText: { color: apbTeal, fontWeight: "800", fontSize: 13 },

  chartBox: {
    marginHorizontal: 20,
    backgroundColor: "#FFF",
    borderRadius: 34,
    padding: 25,
    marginBottom: 35,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 5,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  chartHeading: { fontSize: 16, fontWeight: "800", color: "#2C3E50" },
  percentBadge: {
    backgroundColor: "#EBF7F5",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  percentText: { color: apbTeal, fontSize: 12, fontWeight: "800" },
  chartArea: { alignItems: "center" },
  chartFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    paddingHorizontal: 10,
  },
  chartMonth: { fontSize: 10, color: "#BDC3C7", fontWeight: "800" },

  servicesHeader: {
    paddingHorizontal: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    alignItems: "center",
  },
  servicesTitle: { fontSize: 19, fontWeight: "900", color: "#2C3E50" },
  seeAllText: { color: apbTeal, fontWeight: "700", fontSize: 14 },
  serviceGrid: {
    marginHorizontal: 20,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  gridCell: {
    width: "30%",
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: apbTeal,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 0,
  },
  iconLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#34495E",
    marginTop: 10,
    textAlign: "center",
  },
});
