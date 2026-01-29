import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  Modal,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

/* ================= COLORS ================= */
const COLORS = {
  bg: '#0f0f14',
  card: '#1c1c34',
  gold: '#D4AF37',
  goldSoft: '#E6C76A',
  text: '#ffffff',
  muted: '#9ca3af',
  inputBg: '#12121c',
  primary: '#6c63ff',
};

const LEAVE_TYPES = ['Sick', 'Casual', 'Earned', 'Maternity', 'Paternity', 'Others'];

/* ================= HELPERS ================= */
const today = new Date();
const isAfterOnePM = today.getHours() >= 13;

function isSunday(date: Date) {
  return date.getDay() === 0;
}

function formatDateDisplay(date: Date) {
  return date.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

function toSqlDateString(date: Date) {
  return date.toISOString().split('T')[0];
}

/* ================= SCREEN ================= */
export default function ApplyLeaveScreen(): JSX.Element {
  const navigation = useNavigation<any>();
  const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://YOUR_LOCAL_IP:5003/api';

  // Form States
  const [leaveType, setLeaveType] = useState('Casual');
  const [isMultipleDays, setIsMultipleDays] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [reason, setReason] = useState('');

  // UI States
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [pickingEnd, setPickingEnd] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ===== BACK NAVIGATION HANDLER ===== */
  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // Fallback if there's no history (prevents the ERROR)
      navigation.navigate('Dashboard');
    }
  };

  /* ===== DATABASE SUBMISSION ===== */
  const handleSubmit = async () => {
  if (!startDate) return Alert.alert("Error", "Please select a date.");
  if (isMultipleDays && !endDate) return Alert.alert("Error", "Please select an end date.");
  if (!reason.trim()) return Alert.alert("Error", "Please provide a reason.");

  setLoading(true);

  const leaveDateValue = isMultipleDays && endDate
    ? `${toSqlDateString(startDate)} to ${toSqlDateString(endDate)}`
    : toSqlDateString(startDate);

  const payload = {
    user_id: 1, 
    leave_type: leaveType,
    leave_date: leaveDateValue, 
    reason: reason,
    status: 'Pending',
    applied_at: new Date().toISOString(),
  };

  try {
    const response = await fetch(`${backendUrl}/leaves/apply`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      Alert.alert("Success", "Leave request submitted!", [
        { text: "OK", onPress: () => navigation.navigate('Dashboard') }
      ]);
    } else {
      Alert.alert("Error", "Server returned an error.");
    }
  } catch (error) {
    console.error(error);
    Alert.alert("Error", "Failed to connect to the server.");
  } finally {
    setLoading(false);
  }
};
  /* ===== DATE LOGIC ===== */
  const onDateChange = (_: any, selected?: Date) => {
    if (!selected) { setShowPicker(false); return; }
    if (isSunday(selected)) { Alert.alert('Invalid Date', 'Sundays are not allowed'); setShowPicker(false); return; }
    if (selected.toDateString() === today.toDateString() && isAfterOnePM) {
      Alert.alert('Invalid Date', 'Today cannot be selected after 1 PM');
      setShowPicker(false);
      return;
    }

    if (!isMultipleDays) {
      setStartDate(selected);
      setEndDate(null);
      setShowPicker(false);
    } else {
      if (!pickingEnd) {
        setStartDate(selected);
        setEndDate(null);
        setPickingEnd(true);
        if (Platform.OS === 'android') {
          setShowPicker(false);
          setTimeout(() => setShowPicker(true), 100);
        }
      } else {
        if (startDate && selected < startDate) {
          Alert.alert('Invalid Range', 'End date cannot be before start date');
          return;
        }
        setEndDate(selected);
        setPickingEnd(false);
        setShowPicker(false);
      }
    }
  };

  const calculateTotalDays = () => {
    if (!startDate) return 0;
    if (!isMultipleDays || !endDate) return 1;
    const diff = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
  };

  return (
    <SafeAreaView style={styles.root}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Icon name="arrow-left" size={24} color={COLORS.gold} />
        </TouchableOpacity>
        <Text style={styles.heading}>Apply Leave</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.label}>Leave Type</Text>
          <TouchableOpacity style={styles.inputBox} onPress={() => setShowTypeModal(true)}>
            <Text style={styles.inputText}>{leaveType} Leave</Text>
            <Icon name="chevron-down" size={20} color={COLORS.gold} />
          </TouchableOpacity>

          <Text style={styles.label}>Duration</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity 
              style={[styles.toggleBtn, !isMultipleDays && styles.toggleBtnActive]}
              onPress={() => { setIsMultipleDays(false); setEndDate(null); setPickingEnd(false); }}
            >
              <Text style={[styles.toggleText, !isMultipleDays && styles.activeToggleText]}>Single Day</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.toggleBtn, isMultipleDays && styles.toggleBtnActive]}
              onPress={() => { setIsMultipleDays(true); setPickingEnd(false); }}
            >
              <Text style={[styles.toggleText, isMultipleDays && styles.activeToggleText]}>Multiple Days</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>{isMultipleDays ? "Leave Period" : "Leave Date"}</Text>
          <TouchableOpacity style={styles.inputBox} onPress={() => { setPickingEnd(false); setShowPicker(true); }}>
            <Text style={styles.inputText}>
              {!startDate ? 'Select Date' : 
                (isMultipleDays && endDate) ? `${formatDateDisplay(startDate)} - ${formatDateDisplay(endDate)}` :
                (isMultipleDays && pickingEnd) ? `${formatDateDisplay(startDate)} - Select End` :
                formatDateDisplay(startDate)
              }
            </Text>
            <Icon name="calendar-month" size={20} color={COLORS.gold} />
          </TouchableOpacity>

          {startDate && <Text style={styles.totalDaysText}>Total Days: {calculateTotalDays()}</Text>}

          <Text style={styles.label}>Reason</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Why are you taking leave?"
            placeholderTextColor={COLORS.muted}
            multiline
            value={reason}
            onChangeText={setReason}
          />

          <TouchableOpacity 
            style={[styles.submitBtn, loading && { opacity: 0.6 }]} 
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : (
              <>
                <Icon name="check-circle" size={20} color="#fff" />
                <Text style={styles.submitText}>Submit Request</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* LEAVE BALANCE */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Leave Balance</Text>
          <View style={styles.balanceGrid}>
            {[
              ['Sick', 12], ['Casual', 10], ['Earned', 15],
              ['Maternity', 90], ['Paternity', 7], ['Others', 5]
            ].map(([type, value]) => (
              <View key={type as string} style={styles.balanceCard}>
                <Text style={styles.balanceTitle}>{type}</Text>
                <Text style={styles.balanceValue}>{value}</Text>
                <Text style={styles.balanceSub}>Available</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* TYPE MODAL */}
      <Modal visible={showTypeModal} transparent animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setShowTypeModal(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Leave Type</Text>
            {LEAVE_TYPES.map((type) => (
              <TouchableOpacity 
                key={type} 
                style={styles.modalOption}
                onPress={() => { setLeaveType(type); setShowTypeModal(false); }}
              >
                <Text style={[styles.modalOptionText, leaveType === type && { color: COLORS.gold }]}>{type}</Text>
                {leaveType === type && <Icon name="check" size={20} color={COLORS.gold} />}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* DATE PICKER */}
      {showPicker && (
        <DateTimePicker
          value={(pickingEnd && startDate) || startDate || today}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
          minimumDate={pickingEnd && startDate ? startDate : today}
          onChange={onDateChange}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, gap: 15 },
  backBtn: { backgroundColor: COLORS.card, padding: 8, borderRadius: 12 },
  heading: { fontSize: 24, fontWeight: '800', color: COLORS.gold },
  container: { padding: 20 },
  card: { backgroundColor: COLORS.card, borderRadius: 24, padding: 20, marginBottom: 20 },
  cardTitle: { color: COLORS.gold, fontSize: 18, fontWeight: '700', marginBottom: 15 },
  label: { color: COLORS.goldSoft, fontSize: 13, fontWeight: '600', marginTop: 15, marginBottom: 8 },
  inputBox: { backgroundColor: COLORS.inputBg, borderRadius: 15, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#2d2d44' },
  inputText: { color: COLORS.text, fontSize: 15 },
  totalDaysText: { color: COLORS.gold, fontSize: 12, marginTop: 8, fontWeight: '600', textAlign: 'right' },
  textArea: { backgroundColor: COLORS.inputBg, borderRadius: 15, padding: 15, minHeight: 100, color: COLORS.text, textAlignVertical: 'top', borderWidth: 1, borderColor: '#2d2d44' },
  submitBtn: { backgroundColor: COLORS.primary, borderRadius: 15, padding: 16, flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 25 },
  submitText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  toggleContainer: { flexDirection: 'row', backgroundColor: COLORS.inputBg, borderRadius: 12, padding: 4 },
  toggleBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  toggleBtnActive: { backgroundColor: COLORS.card },
  toggleText: { color: COLORS.muted, fontWeight: '600' },
  activeToggleText: { color: COLORS.gold },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: COLORS.card, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, paddingBottom: 40 },
  modalTitle: { color: COLORS.gold, fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  modalOption: { paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#2d2d44', flexDirection: 'row', justifyContent: 'space-between' },
  modalOptionText: { color: '#fff', fontSize: 16 },
  balanceGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  balanceCard: { width: '31%', backgroundColor: '#23233d', borderRadius: 15, padding: 12, alignItems: 'center' },
  balanceTitle: { color: COLORS.muted, fontSize: 11 },
  balanceValue: { color: COLORS.gold, fontSize: 20, fontWeight: 'bold', marginVertical: 2 },
  balanceSub: { color: COLORS.muted, fontSize: 10 },
});