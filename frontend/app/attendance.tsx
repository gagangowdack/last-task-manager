import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { attendanceCalendar } from '@/data/attendanceCalendar';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function AttendanceScreen(): JSX.Element {
  const [time, setTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = new Date(year, month, 1).getDay();

  const monthLabel = selectedDate.toLocaleString('default', {
    month: 'long',
    year: 'numeric',
  });

  const onDateChange = (_: any, date?: Date) => {
    setShowPicker(false);
    if (date) setSelectedDate(date);
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* HEADER */}
        <View style={styles.header}>
          <Icon name="calendar-check" size={26} color="#ffe6a7" />
          <Text style={styles.headerTitle}>Attendance System</Text>
        </View>

        <Text style={styles.pageTitle}>Attendance Management</Text>

        {/* USER CARD */}
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.userName}>Jeevan Gowda S</Text>
            <View style={styles.online}>
              <Text style={styles.onlineText}>● Online</Text>
            </View>
          </View>

          <View style={styles.infoGrid}>
            <InfoBox title="CURRENT STATUS" value="Session Active" sub="Since 10:46 AM" green />
            <InfoBox title="TODAY'S DATE" value={selectedDate.toDateString()} />
            <InfoBox title="CURRENT TIME" value={time.toLocaleTimeString()} />
            <InfoBox title="SESSION DURATION" value="00h 41m 13s" />
          </View>

          <View style={styles.actions}>
            <ActionBtn text="End Session" red />
            <ActionBtn text="Refresh Session" blue />
          </View>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <StatCard label="Present Days" value="7" />
          <StatCard label="Absent Days" value="15" />
          <StatCard label="Late Arrivals" value="3" />
          <StatCard label="Half Days" value="2" />
          <StatCard label="Working Days" value="27" />
        </View>

        {/* SELECT MONTH */}
        <View style={styles.filterCard}>
          <Text style={styles.filterLabel}>SELECT MONTH</Text>

          <TouchableOpacity
            style={styles.monthInput}
            onPress={() => setShowPicker(true)}
          >
            <Text style={styles.monthText}>{monthLabel}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply Filters</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetBtn}>
            <Text style={styles.applyText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {/* WEEK HEADER */}
        <View style={styles.weekHeader}>
          {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
            <View key={day} style={styles.weekDay}>
              <Text style={styles.weekText}>{day}</Text>
            </View>
          ))}
        </View>

        {/* CALENDAR GRID */}
        <View style={styles.calendarGrid}>
          {Array.from({ length: startOffset }).map((_, i) => (
            <View key={`empty-${i}`} style={styles.emptyDay} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => (
            <View key={i} style={styles.dayCard}>
              <Text style={styles.date}>{i + 1}</Text>
            </View>
          ))}
        </View>

        {/* LEGEND */}
        <View style={styles.legend}>
          <Legend color="#2ecc71" text="Present" />
          <Legend color="#f39c12" text="Late" />
          <Legend color="#3498db" text="Half Day" />
          <Legend color="#e74c3c" text="Absent" />
          <Legend color="#9b59b6" text="Weekend" />
        </View>

        {/* DATE PICKER */}
        {showPicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
          />
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- COMPONENTS ---------- */

function InfoBox({ title, value, sub, green }: any) {
  return (
    <View style={styles.infoBox}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={[styles.infoValue, green && { color: '#2ecc71' }]}>{value}</Text>
      {sub && <Text style={styles.infoSub}>{sub}</Text>}
    </View>
  );
}

function ActionBtn({ text, red, blue }: any) {
  return (
    <TouchableOpacity
      style={[
        styles.actionBtn,
        red && { backgroundColor: '#e74c3c' },
        blue && { backgroundColor: '#3498db' },
      ]}
    >
      <Text style={styles.actionText}>{text}</Text>
    </TouchableOpacity>
  );
}

function StatCard({ label, value }: any) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Legend({ color, text }: any) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{text}</Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerTitle: { color: '#ffe6a7', fontSize: 20, fontWeight: 'bold' },
  pageTitle: { color: '#ffe6a7', fontSize: 24, marginVertical: 16 },

  card: { backgroundColor: '#1c1c34', borderRadius: 20, padding: 16, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  userName: { color: '#ffe6a7', fontSize: 18, fontWeight: 'bold' },
  online: { backgroundColor: '#1e824c', padding: 6, borderRadius: 10 },
  onlineText: { color: '#2ecc71' },

  infoGrid: { gap: 12, marginTop: 14 },
  infoBox: { backgroundColor: '#23233d', padding: 14, borderRadius: 14 },
  infoTitle: { color: '#aaa', fontSize: 12 },
  infoValue: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  infoSub: { color: '#aaa', marginTop: 4 },

  actions: { flexDirection: 'row', gap: 12, marginTop: 14 },
  actionBtn: { flex: 1, padding: 14, borderRadius: 14, alignItems: 'center' },
  actionText: { color: '#fff', fontWeight: 'bold' },

  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  statCard: { width: '47%', backgroundColor: '#1c1c34', borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { color: '#ffe6a7', fontSize: 22, fontWeight: 'bold' },
  statLabel: { color: '#aaa', marginTop: 4 },

  filterCard: { backgroundColor: '#1c1c34', borderRadius: 18, padding: 16, marginBottom: 20 },
  filterLabel: { color: '#ffe6a7', marginBottom: 6 },
  monthInput: { backgroundColor: '#12121c', borderRadius: 12, padding: 14 },
  monthText: { color: '#fff' },

  applyBtn: { backgroundColor: '#6c63ff', padding: 14, borderRadius: 14, marginTop: 10 },
  resetBtn: { backgroundColor: '#555', padding: 14, borderRadius: 14, marginTop: 10 },
  applyText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },

  weekHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  weekDay: { width: '13.5%', alignItems: 'center' },
  weekText: { color: '#ffe6a7', fontSize: 12, fontWeight: '600' },

  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  emptyDay: { width: '13.5%', height: 50, marginBottom: 8 },
  dayCard: {
    width: '13.5%',
    height: 50,
    backgroundColor: '#23233d',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  date: { color: '#fff', fontSize: 14, fontWeight: 'bold' },

  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { color: '#aaa' },
});
