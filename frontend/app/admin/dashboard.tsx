import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  StatusBar,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import axios from 'axios';

const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.75;

/* ================= COLORS ================= */
const COLORS = {
  bg: '#0a0b14',
  card: '#161b30',
  accent: '#f1c40f',
  green: '#2ecc71',
  red: '#e74c3c',
  orange: '#f39c12',
  blue: '#3498db',
  textMain: '#ffffff',
  textMuted: '#8b949e',
  border: '#21263d',
};

/* ================= TASK DATA ================= */
const TASKS = {
  pending: 16,
  inProgress: 9,
  completed: 586,
};

const TOTAL_TASKS =
  TASKS.pending + TASKS.inProgress + TASKS.completed;

const API_BASE_URL = 'http://192.168.29.250:5000/api'; // Replace with your backend

export default function AdminDashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [leaves, setLeaves] = useState([]);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  const currentDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const toggleMenu = () => {
    Animated.timing(slideAnim, {
      toValue: menuOpen ? -DRAWER_WIDTH : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
    setMenuOpen(!menuOpen);
  };

  // Fetch leaves from backend
  const fetchLeaves = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/leaves`);
      setLeaves(response.data);
    } catch (error) {
      console.error('Error fetching leaves:', error);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Approve / Reject leave
  const handleLeaveAction = async (id, action) => {
    try {
      await axios.put(`${API_BASE_URL}/leaves/${id}`, { status: action });
      Alert.alert('Success', `Leave ${action}ed successfully`);
      fetchLeaves(); // refresh list
    } catch (error) {
      console.error('Error updating leave:', error);
      Alert.alert('Error', 'Failed to update leave');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ================= DRAWER ================= */}
      <Animated.View
        style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}
      >
        <View style={styles.profile}>
          <Icon name="account-circle" size={60} color={COLORS.accent} />
          <Text style={styles.name}>Admin User</Text>
          <Text style={styles.role}>Administrator</Text>
        </View>

        <ScrollView>
          <DrawerItem icon="view-dashboard" label="Dashboard" active />
          <DrawerItem icon="briefcase-outline" label="Projects" />
          <DrawerItem icon="calendar-check-outline" label="Attendance" />
          <DrawerItem icon="account-group-outline" label="Users" />
          <DrawerItem icon="plus-box-outline" label="Create Task" />
          <View style={styles.divider} />
          <DrawerItem
            icon="logout"
            label="Logout"
            onPress={() => router.replace('/')}
          />
        </ScrollView>
      </Animated.View>

      {/* ================= MAIN ================= */}
      <View style={styles.main}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={toggleMenu}>
            <Icon name="menu" size={28} color={COLORS.accent} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>TASK MANAGER</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.breakBtnRed}>
              <Text style={styles.breakText}>Lunch</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.breakBtnGreen}>
              <Text style={styles.breakText}>Tea</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.welcomeText}>Welcome, Admin</Text>

          {/* DAILY ANALYTICS */}
          <View style={styles.sectionHeader}>
            <View style={styles.row}>
              <Icon name="chart-timeline-variant" size={18} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Daily Analytics</Text>
            </View>
            <Text style={styles.dateText}>{currentDate}</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <StatBox label="Present Today" count="0" color={COLORS.green} />
            <StatBox label="Absent Today" count="20" color={COLORS.red} />
            <StatBox label="On Leave" count="2" color={COLORS.orange} />
            <StatBox label="Tasks Completed" count={TASKS.completed} color={COLORS.blue} />
          </ScrollView>

          {/* ================= TASK SUMMARY ================= */}
          <View style={styles.summaryCard}>
            <Text style={styles.cardTitle}>Task Summary</Text>
            <View style={styles.totalBox}>
              <Text style={styles.totalNumber}>{TOTAL_TASKS}</Text>
              <Text style={styles.totalLabel}>TOTAL TASKS</Text>
            </View>
            <View style={styles.progressBarContainer}>
              <View style={[styles.progressBar, { flex: TASKS.completed, backgroundColor: COLORS.green }]} />
              <View style={[styles.progressBar, { flex: TASKS.inProgress, backgroundColor: COLORS.blue }]} />
              <View style={[styles.progressBar, { flex: TASKS.pending, backgroundColor: COLORS.orange }]} />
            </View>
            <View style={styles.legendRow}>
              <LegendItem label="Completed" count={TASKS.completed} color={COLORS.green} />
              <LegendItem label="In Progress" count={TASKS.inProgress} color={COLORS.blue} />
              <LegendItem label="Pending" count={TASKS.pending} color={COLORS.orange} />
            </View>
          </View>

          {/* ================= ACTIVE USERS ================= */}
          <View style={[styles.sectionHeader, { marginTop: 25 }]}>
            <View style={styles.row}>
              <Icon name="account-group" size={18} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Today's Active Users</Text>
            </View>
          </View>

          <View style={styles.userGrid}>
            <UserCard name="Admin" email="admin@gmail.com" status="Active" />
            <UserCard name="Ashok Kumar NV" email="ashok@gmail.com" status="Offline" />
            <UserCard name="Bhuvan P Jain" email="bhuvan@gmail.com" status="Offline" />
            <UserCard name="Chandan R" email="chandan@gmail.com" status="Offline" />
          </View>

          {/* ================= LEAVE APPROVAL ================= */}
          <View style={[styles.sectionHeader, { marginTop: 30 }]}>
            <View style={styles.row}>
              <Icon name="calendar-remove" size={18} color={COLORS.accent} />
              <Text style={styles.sectionTitle}>Leave Approvals</Text>
            </View>
          </View>

          {/* Backend connected leave approval */}
          <View style={styles.leaveContainer}>
            {leaves.length === 0 ? (
              <Text style={{ color: COLORS.textMuted }}>No pending leave requests.</Text>
            ) : (
              leaves.map((leave) => (
                <View key={leave.id} style={styles.leaveCard}>
                  <Text style={styles.leaveUser}>{leave.name}</Text>
                  <Text style={styles.leaveType}>Type: {leave.leaveType}</Text>
                  <Text style={styles.leaveDate}>
                    Date: {leave.fromDate} → {leave.toDate}
                  </Text>
                  <Text style={styles.leaveReason}>Reason: {leave.reason}</Text>

                  {leave.status === 'Pending' && (
                    <View style={styles.leaveActions}>
                      <TouchableOpacity
                        style={styles.approveBtn}
                        onPress={() => handleLeaveAction(leave.id, 'Approved')}
                      >
                        <Text style={styles.actionText}>Approve</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.rejectBtn}
                        onPress={() => handleLeaveAction(leave.id, 'Rejected')}
                      >
                        <Text style={styles.actionText}>Reject</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {leave.status !== 'Pending' && (
                    <Text
                      style={{
                        color: leave.status === 'Approved' ? COLORS.green : COLORS.red,
                        marginTop: 8,
                        fontWeight: 'bold',
                      }}
                    >
                      {leave.status}
                    </Text>
                  )}
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </View>

      {menuOpen && <TouchableOpacity style={styles.overlay} onPress={toggleMenu} />}
    </View>
  );
}

/* ================= COMPONENTS ================= */

const StatBox = ({ label, count, color }: any) => (
  <View style={[styles.statBox, { borderTopColor: color }]}>
    <Text style={[styles.statCount, { color }]}>{count}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const LegendItem = ({ label, count, color }: any) => (
  <View style={styles.legendItem}>
    <View style={[styles.dot, { backgroundColor: color }]} />
    <Text style={styles.legendLabel}>{label}</Text>
    <Text style={styles.legendCount}>{count}</Text>
  </View>
);

const UserCard = ({ name, email, status }: any) => (
  <View style={styles.userCard}>
    <Icon name="account" size={28} color={COLORS.textMuted} />
    <Text style={styles.userName}>{name}</Text>
    <Text style={styles.userEmail}>{email}</Text>
    <Text style={{ color: status === 'Active' ? COLORS.green : COLORS.textMuted }}>
      {status}
    </Text>
  </View>
);

const DrawerItem = ({ icon, label, active, onPress }: any) => (
  <TouchableOpacity
    style={[styles.drawerItem, active && styles.drawerActive]}
    onPress={onPress}
  >
    <Icon name={icon} size={22} color={active ? COLORS.accent : '#ccc'} />
    <Text style={[styles.drawerText, active && { color: COLORS.accent }]}>{label}</Text>
  </TouchableOpacity>
);

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  main: { flex: 1, paddingTop: 50 },
  row: { flexDirection: 'row', alignItems: 'center' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerTitle: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  headerRight: { flexDirection: 'row', gap: 8 },

  breakBtnRed: { backgroundColor: COLORS.red, padding: 6, borderRadius: 6 },
  breakBtnGreen: { backgroundColor: COLORS.green, padding: 6, borderRadius: 6 },
  breakText: { color: '#fff', fontSize: 10 },

  welcomeText: { color: '#fff', fontSize: 22, fontWeight: 'bold', margin: 20 },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  sectionTitle: { color: '#fff', marginLeft: 8, fontWeight: '600' },
  dateText: { color: COLORS.textMuted, fontSize: 11 },

  statBox: {
    backgroundColor: COLORS.card,
    width: 120,
    padding: 15,
    borderRadius: 12,
    marginLeft: 20,
    borderTopWidth: 3,
  },
  statCount: { fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: COLORS.textMuted, fontSize: 10 },

  summaryCard: {
    backgroundColor: COLORS.card,
    margin: 20,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 12 },
  totalBox: { alignItems: 'center', marginBottom: 16 },
  totalNumber: { fontSize: 34, fontWeight: '700', color: COLORS.accent },
  totalLabel: { fontSize: 11, color: COLORS.textMuted },
  progressBarContainer: {
    flexDirection: 'row',
    height: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#ffffff10',
    marginBottom: 16,
  },
  progressBar: { height: '100%' },
  legendRow: { flexDirection: 'row', justifyContent: 'space-between' },
  legendItem: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  legendLabel: { color: COLORS.textMuted, fontSize: 11 },
  legendCount: { color: '#fff', fontSize: 11, fontWeight: '600' },

  userGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 15,
  },
  userCard: {
    backgroundColor: COLORS.card,
    width: '47%',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
  },
  userName: { color: '#fff', fontWeight: 'bold', marginTop: 6 },
  userEmail: { color: COLORS.textMuted, fontSize: 9 },

  leaveContainer: { paddingHorizontal: 20 },
  leaveCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
  },
  leaveUser: { color: '#fff', fontWeight: 'bold' },
  leaveType: { color: COLORS.orange, fontSize: 12 },
  leaveDate: { color: COLORS.blue, fontSize: 11, marginBottom: 4 },
  leaveReason: { color: COLORS.textMuted, fontSize: 11, marginBottom: 10 },
  leaveActions: { flexDirection: 'row', justifyContent: 'space-between' },
  approveBtn: { backgroundColor: COLORS.green, padding: 6, borderRadius: 6 },
  rejectBtn: { backgroundColor: COLORS.red, padding: 6, borderRadius: 6 },
  actionText: { color: '#fff', fontSize: 11 },

  drawer: {
    position: 'absolute',
    width: DRAWER_WIDTH,
    height: '100%',
    backgroundColor: COLORS.card,
    padding: 20,
    zIndex: 100,
  },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.8)' },
  profile: { alignItems: 'center', marginBottom: 20 },
  name: { color: '#fff', fontWeight: 'bold' },
  role: { color: COLORS.accent },
  drawerItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  drawerActive: { backgroundColor: '#f1c40f20', borderRadius: 8 },
  drawerText: { marginLeft: 15, color: '#ccc' },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: 15 },
});
