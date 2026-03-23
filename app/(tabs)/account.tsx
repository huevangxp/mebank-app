import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import QRCode from "react-native-qrcode-svg";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const apbTeal = "#1A8F7F";
const apbLightTeal = "#43A08E";
const apbBackground = "#F5F8F7";

const ACCOUNTS = [
  {
    id: "1",
    name: "Savings Account",
    balance: "175,450,000",
    accountNo: "0000200100108241",
    symbol: "LAK",
    flag: "🇱🇦",
  },
  {
    id: "2",
    name: "Checking Account",
    balance: "3,200.00",
    accountNo: "9900200140105232",
    symbol: "USD",
    flag: "🇺🇸",
  },
  {
    id: "3",
    name: "Payroll Account",
    balance: "25,400",
    accountNo: "8800200120104245",
    symbol: "THB",
    flag: "🇹🇭",
  },
];

export default function AccountScreen() {
  const [selectedAccount, setSelectedAccount] = useState<
    (typeof ACCOUNTS)[0] | null
  >(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleShowQR = (account: (typeof ACCOUNTS)[0]) => {
    setSelectedAccount(account);
    setModalVisible(true);
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>My Accounts</ThemedText>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add-circle" size={28} color={apbTeal} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={ACCOUNTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handleShowQR(item)}
          >
            <LinearGradient
              colors={[apbTeal, apbLightTeal]}
              style={styles.card}
            >
              <View style={styles.cardTop}>
                <View>
                  <ThemedText style={styles.cardLabel}>{item.name}</ThemedText>
                  <ThemedText style={styles.accountNo}>
                    A/C {item.accountNo}
                  </ThemedText>
                </View>
                <View style={styles.curBadge}>
                  <ThemedText style={styles.curBadgeText}>
                    {item.symbol}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.cardMid}>
                <ThemedText style={styles.balanceText}>{item.balance}</ThemedText>
                <ThemedText style={styles.flagIcon}>{item.flag}</ThemedText>
              </View>

              <View style={styles.cardBottom}>
                <View style={styles.qrIconContainer}>
                  <Ionicons name="qr-code" size={20} color="#FFF" />
                  <ThemedText style={styles.qrText}>Show QR</ThemedText>
                </View>
                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.6)" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>

            <ThemedText style={styles.modalTitle}>Receive Money</ThemedText>
            <ThemedText style={styles.modalSubtitle}>
              Scan this QR to pay {selectedAccount?.name}
            </ThemedText>

            <View style={styles.qrContainer}>
              {selectedAccount && (
                <QRCode
                  value={selectedAccount.accountNo}
                  size={200}
                  color={apbTeal}
                  backgroundColor="#FFF"
                />
              )}
            </View>

            <View style={styles.accountCardSmall}>
              <ThemedText style={styles.accountNoSmall}>
                {selectedAccount?.accountNo}
              </ThemedText>
              <ThemedText style={styles.accountNameSmall}>
                {selectedAccount?.name}
              </ThemedText>
            </View>

            <TouchableOpacity style={styles.shareBtn}>
              <Ionicons name="share-outline" size={20} color="#FFF" />
              <ThemedText style={styles.shareBtnText}>Share QR Code</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#2C3E50",
  },
  addBtn: {
    padding: 5,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 20,
  },
  card: {
    padding: 24,
    borderRadius: 30,
    shadowColor: apbTeal,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  cardLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  accountNo: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4,
  },
  curBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  curBadgeText: {
    color: "#FFF",
    fontWeight: "900",
    fontSize: 12,
  },
  cardMid: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  balanceText: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFF",
  },
  flagIcon: {
    fontSize: 28,
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    paddingTop: 15,
  },
  qrIconContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  qrText: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#FFF",
    width: "100%",
    borderRadius: 40,
    padding: 30,
    alignItems: "center",
    position: "relative",
  },
  closeBtn: {
    position: "absolute",
    right: 20,
    top: 20,
    padding: 10,
    zIndex: 1,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#2C3E50",
    marginTop: 10,
  },
  modalSubtitle: {
    fontSize: 14,
    color: "#7F8C8D",
    marginTop: 5,
    marginBottom: 30,
    textAlign: "center",
  },
  qrContainer: {
    padding: 24,
    backgroundColor: "#FFF",
    borderRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 30,
  },
  accountCardSmall: {
    alignItems: "center",
    marginBottom: 35,
  },
  accountNoSmall: {
    fontSize: 20,
    fontWeight: "800",
    color: "#2C3E50",
    letterSpacing: 1,
  },
  accountNameSmall: {
    fontSize: 14,
    color: "#95A5A6",
    fontWeight: "600",
    marginTop: 4,
  },
  shareBtn: {
    backgroundColor: apbTeal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    width: "100%",
    paddingVertical: 18,
    borderRadius: 20,
  },
  shareBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
  },
});

