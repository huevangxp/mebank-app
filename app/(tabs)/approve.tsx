import { StyleSheet, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

const apbTeal = '#1A8F7F';
const apbLightTeal = '#43A08E';
const apbBackground = '#F5F8F7';
const { width } = Dimensions.get('window');

const PENDING_APPROVALS = [
  { id: '1', type: 'Transfer', recipient: 'Somchai P.', amount: '$450.00', date: 'Today, 2:30 PM', account: ' Savings ...1234' },
  { id: '2', type: 'Bill Payment', recipient: 'Electricity Utility', amount: '$85.20', date: 'Today, 10:15 AM', account: 'Checking ...5678' },
  { id: '3', type: 'Transfer', recipient: 'Apple Store', amount: '$1,299.00', date: 'Yesterday', account: 'Checking ...5678' },
];

export default function ApproveScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const isDark = colorScheme === 'dark';

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* PREMIUM HEADER - MATCHES INDEX PAGE */}
        <View style={styles.approveHeader}>
          <View style={styles.headerLeft}>
             <View style={styles.brandBadge}><Ionicons name="shield-checkmark" size={24} color="#FFF" /></View>
             <View>
                <ThemedText style={styles.headerTitle}>Authorizations</ThemedText>
                <ThemedText style={styles.headerSubtitle}>{PENDING_APPROVALS.length} Pending Actions</ThemedText>
             </View>
          </View>
          <TouchableOpacity style={styles.historyBtn}>
             <Ionicons name="time-outline" size={24} color={apbTeal} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
           {/* SECTION: MAIN PENDING LIST */}
           <View style={styles.sectionHead}>
              <ThemedText style={styles.sectionLabel}>Transactions requiring approval</ThemedText>
           </View>
           
           {PENDING_APPROVALS.map((item) => (
             <ThemedView key={item.id} style={styles.approvalCard}>
                <View style={styles.cardHeader}>
                   <View style={styles.typeBadge}><ThemedText style={styles.typeText}>{item.type}</ThemedText></View>
                   <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                </View>
                
                <View style={styles.recipientRow}>
                   <ThemedText style={styles.toLabel}>To:</ThemedText>
                   <ThemedText style={styles.recipientName}>{item.recipient}</ThemedText>
                </View>
                
                <View style={styles.amountArea}>
                   <ThemedText style={styles.amountLabel}>Amount</ThemedText>
                   <ThemedText style={styles.amountValue}>{item.amount}</ThemedText>
                </View>

                <View style={[styles.divider, { backgroundColor: isDark ? '#333' : '#EEE' }]} />
                
                <View style={styles.accountRow}>
                   <Ionicons name="wallet-outline" size={16} color="#888" />
                   <ThemedText style={styles.accountName}>From: {item.account}</ThemedText>
                </View>

                <View style={styles.actionButtons}>
                   <TouchableOpacity style={styles.declineBtn}><ThemedText style={styles.declineText}>Decline</ThemedText></TouchableOpacity>
                   <TouchableOpacity style={styles.approveBtn}>
                      <LinearGradient colors={[apbTeal, apbLightTeal]} style={styles.gradientBtn}>
                         <ThemedText style={styles.approveText}>Approve</ThemedText>
                      </LinearGradient>
                   </TouchableOpacity>
                </View>
             </ThemedView>
           ))}

           {/* SECURITY FOOTER */}
           <View style={styles.securityBox}>
              <Ionicons name="lock-closed" size={16} color={apbTeal} />
              <ThemedText style={styles.securityText}>Secure biometric approval is active</ThemedText>
           </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: apbBackground },
  approveHeader: {
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 15, elevation: 5,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  brandBadge: { width: 44, height: 44, borderRadius: 15, backgroundColor: apbTeal, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#2C3E50' },
  headerSubtitle: { fontSize: 13, color: '#95A5A6', fontWeight: '600' },
  historyBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: apbTeal + '10', justifyContent: 'center', alignItems: 'center' },
  
  content: { paddingVertical: 25, paddingHorizontal: 20 },
  sectionHead: { marginBottom: 20 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#7F8C8D', textTransform: 'uppercase', letterSpacing: 0.5 },
  
  approvalCard: {
    backgroundColor: '#FFF',
    borderRadius: 30,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10, elevation: 3,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  typeBadge: { backgroundColor: apbTeal + '10', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  typeText: { color: apbTeal, fontSize: 11, fontWeight: '800' },
  dateText: { fontSize: 11, color: '#BDC3C7', fontWeight: '700' },
  
  recipientRow: { marginBottom: 15 },
  toLabel: { fontSize: 12, color: '#95A5A6', marginBottom: 2, fontWeight: '600' },
  recipientName: { fontSize: 18, fontWeight: '800', color: '#2D3436' },
  
  amountArea: { marginBottom: 20 },
  amountLabel: { fontSize: 12, color: '#95A5A6', marginBottom: 2, fontWeight: '600' },
  amountValue: { fontSize: 26, fontWeight: '900', color: apbTeal },
  
  divider: { height: 1, marginVertical: 15 },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 24 },
  accountName: { fontSize: 12, color: '#7F8C8D', fontWeight: '600' },
  
  actionButtons: { flexDirection: 'row', gap: 12 },
  declineBtn: { flex: 1, height: 50, borderRadius: 18, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8F9F9' },
  declineText: { color: '#E74C3C', fontWeight: '800', fontSize: 14 },
  approveBtn: { flex: 2 },
  gradientBtn: { height: 50, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  approveText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
  
  securityBox: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 10, paddingBottom: 40 },
  securityText: { fontSize: 12, color: '#BDC3C7', fontWeight: '700' },
});
