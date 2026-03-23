import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View, TouchableOpacity, ScrollView, Switch } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const apbTeal = "#1A8F7F";
const apbLightTeal = "#43A08E";
const apbBackground = "#F5F8F7";

export default function ProfileScreen() {
  const renderMenuItem = (
    icon: string,
    label: string,
    onPress?: () => void,
    isDanger = false,
    hasArrow = true
  ) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.menuItem}
      onPress={onPress}
    >
      <View style={styles.menuLeft}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: isDanger ? "#FFF5F5" : "#F8FAFB" },
          ]}
        >
          <Ionicons
            name={icon as any}
            size={20}
            color={isDanger ? "#FF5252" : apbTeal}
          />
        </View>
        <ThemedText
          style={[styles.menuLabel, isDanger && { color: "#FF5252" }]}
        >
          {label}
        </ThemedText>
      </View>
      {hasArrow && (
        <Ionicons
          name="chevron-forward"
          size={18}
          color="#BDC3C7"
        />
      )}
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <ThemedText style={styles.avatarText}>JD</ThemedText>
              <TouchableOpacity style={styles.editAvatarBtn}>
                <Ionicons name="camera" size={16} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
          <ThemedText style={styles.userName}>John Doe</ThemedText>
          <ThemedText style={styles.userEmail}>john.doe@mebank.com</ThemedText>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <ThemedText style={styles.statusText}>Verified User</ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Account Settings</ThemedText>
          <View style={styles.menuGroup}>
            {renderMenuItem("person-outline", "Edit Information")}
            {renderMenuItem("language-outline", "Change Language")}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Security & Privacy</ThemedText>
          <View style={styles.menuGroup}>
            {renderMenuItem("lock-closed-outline", "Change Password")}
            {renderMenuItem("keypad-outline", "Change TPIN")}
            {renderMenuItem("finger-print-outline", "Biometric Lock", undefined, false, false)}
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>More</ThemedText>
          <View style={styles.menuGroup}>
            {renderMenuItem("document-text-outline", "Terms & Conditions")}
            {renderMenuItem("help-circle-outline", "Help Center")}
            {renderMenuItem("log-out-outline", "Logout", undefined, true)}
          </View>
        </View>

        <ThemedText style={styles.versionText}>Version 1.0.42 (Production)</ThemedText>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: apbBackground,
    paddingTop: 60,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 40,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: apbTeal,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 5,
    borderColor: "#FFF",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    position: "relative",
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "900",
    color: "#FFF",
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 5,
    right: 5,
    backgroundColor: apbLightTeal,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  userName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#2C3E50",
  },
  userEmail: {
    fontSize: 14,
    color: "#95A5A6",
    fontWeight: "600",
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#EBF7F5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 15,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: apbTeal,
  },
  statusText: {
    fontSize: 12,
    color: apbTeal,
    fontWeight: "800",
  },
  section: {
    paddingHorizontal: 25,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#95A5A6",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 15,
    paddingLeft: 5,
  },
  menuGroup: {
    backgroundColor: "#FFF",
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 15,
    elevation: 2,
  },
  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F8F7",
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2C3E50",
  },
  versionText: {
    textAlign: "center",
    fontSize: 12,
    color: "#BDC3C7",
    fontWeight: "600",
    marginTop: 10,
  },
});

