import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function AttendancePage() {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  // Simple clock update to mimic the "Current Time" card in your screenshot
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Dummy data based on your "Attendance Summary" table
  const attendanceData = [
    { id: 1, name: 'Admin', email: 'admin@example.com', present: 11, full: 1, half: 0, totalHrs: '8h 00m', status: 'Online' },
    { id: 2, name: 'Ashok Kumar NV', email: 'ashok@example.com', present: 2, full: 0, half: 0, totalHrs: '0h 00m', status: 'Offline' },
    { id: 3, name: 'Bhuvan P Jain', email: 'bhuvan@example.com', present: 3, full: 0, half: 0, totalHrs: '0h 00m', status: 'Offline' },
    { id: 4, name: 'Chandan B', email: 'chandan@example.com', present: 2, full: 0, half: 1, totalHrs: '4h 58m', status: 'Offline' },
  ];

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-left" size={24} color="#f1c40f" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance System</Text>
        <View style={styles.onlineBadge}>
          <View style={styles.onlineDot} />
          <Text style={styles.onlineText}>Online</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* CURRENT SESSION STATS (Top Row in your Image) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
          <View style={styles.statusCard}>
            <Text style={styles.cardLabel}>CURRENT STATUS</Text>
            <Text style={[styles.cardValue, { color: '#2ecc71' }]}>● Session Active</Text>
            <Text style={styles.cardSubText}>Since 09:46 AM</Text>
          </View>

          <View style={styles.statusCard}>
            <Text style={styles.cardLabel}>CURRENT TIME</Text>
            <Text style={styles.cardValue}>{currentTime}</Text>
            <Text style={styles.cardSubText}>Jan 24, 2026</Text>
          </View>

          <View style={styles.statusCard}>
            <Text style={styles.cardLabel}>SESSION DURATION</Text>
            <Text style={styles.cardValue}>~4h 28m</Text>
            <Text style={styles.cardSubText}>Active today</Text>
          </View>
        </ScrollView>

        {/* ACTION BUTTONS */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.btn, { backgroundColor: '#e74c3c' }]}>
            <Icon name="stop-circle-outline" size={18} color="#fff" />
            <Text style={styles.btnText}>End Session</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, { backgroundColor: '#3498db' }]}>
            <Icon name="refresh" size={18} color="#fff" />
            <Text style={styles.btnText}>Refresh</Text>
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <View style={styles.filterContainer}>
          <TouchableOpacity style={styles.filterDropdown}>
            <Text style={styles.filterText}>January 2026</Text>
            <Icon name="chevron-down" size={16} color="#f1c40f" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterDropdown}>
            <Text style={styles.filterText}>All Users</Text>
            <Icon name="chevron-down" size={16} color="#f1c40f" />
          </TouchableOpacity>
        </View>

        {/* ATTENDANCE SUMMARY LIST */}
        <Text style={styles.sectionTitle}>Attendance Summary</Text>
        
        {attendanceData.map((user) => (
          <View key={user.id} style={styles.userSummaryCard}>
            <View style={styles.userInfoRow}>
              <View>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: user.status === 'Online' ? '#2ecc7120' : '#ffffff10' }]}>
                <Text style={[styles.statusTagText, { color: user.status === 'Online' ? '#2ecc71' : '#888' }]}>{user.status}</Text>
              </View>
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Present</Text>
                <Text style={styles.statBoxValue}>{user.present}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Full Days</Text>
                <Text style={styles.statBoxValue}>{user.full}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Half Days</Text>
                <Text style={styles.statBoxValue}>{user.half}</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Total Hrs</Text>
                <Text style={[styles.statBoxValue, { color: '#f1c40f' }]}>{user.totalHrs}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f14' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingTop: 50, 
    paddingBottom: 20, 
    paddingHorizontal: 20, 
    backgroundColor: '#1c1c34' 
  },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  onlineBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2ecc7120', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#2ecc71', marginRight: 6 },
  onlineText: { color: '#2ecc71', fontSize: 10, fontWeight: 'bold' },
  scrollContent: { padding: 20 },
  
  // Status Cards Scroll
  statsScroll: { marginBottom: 20 },
  statusCard: { 
    backgroundColor: '#1c1c34', 
    padding: 15, 
    borderRadius: 15, 
    marginRight: 12, 
    width: width * 0.45,
    borderWidth: 1,
    borderColor: '#252545'
  },
  cardLabel: { color: '#888', fontSize: 10, fontWeight: 'bold', marginBottom: 8 },
  cardValue: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  cardSubText: { color: '#555', fontSize: 11, marginTop: 4 },

  // Action Buttons
  actionRow: { flexDirection: 'row', gap: 12, marginBottom: 25 },
  btn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, borderRadius: 10, gap: 8 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },

  // Filters
  filterContainer: { flexDirection: 'row', gap: 10, marginBottom: 25 },
  filterDropdown: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1c1c34', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#3a3a5a' },
  filterText: { color: '#ccc', fontSize: 12 },

  // Summary Cards
  sectionTitle: { color: '#f1c40f', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  userSummaryCard: { backgroundColor: '#1c1c34', borderRadius: 18, padding: 16, marginBottom: 15, borderWidth: 1, borderColor: '#252545' },
  userInfoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  userName: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  userEmail: { color: '#666', fontSize: 11, marginTop: 2 },
  statusTag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusTagText: { fontSize: 10, fontWeight: 'bold' },
  
  // Grid in Card
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#ffffff08', paddingTop: 15 },
  statBox: { alignItems: 'center' },
  statBoxLabel: { color: '#888', fontSize: 10, marginBottom: 4 },
  statBoxValue: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
});