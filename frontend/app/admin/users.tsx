import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch, // Added for the Active/Inactive toggle
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';

export default function ManageUsers() {
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  // Added 'isActive' (Account enabled) and 'isOnline' (App currently open)
  const [users, setUsers] = useState([
    { 
      id: 25, name: 'Admin User', email: 'admin@example.com', role: 'Admin', 
      leavesTaken: 2, totalLeaves: 12, tasksDone: 45, tasksPending: 2,
      isActive: true, isOnline: true 
    },
    { 
      id: 22, name: 'Ashok kumar NV', email: 'ashok@example.com', role: 'User', 
      leavesTaken: 5, totalLeaves: 12, tasksDone: 12, tasksPending: 8,
      isActive: true, isOnline: false 
    },
    { 
      id: 20, name: 'Rajath Kumar s', email: 'rajath@example.com', role: 'User', 
      leavesTaken: 0, totalLeaves: 12, tasksDone: 30, tasksPending: 1,
      isActive: false, isOnline: false 
    },
  ]);

  // Function to toggle account status
  const toggleUserActive = (id: number) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, isActive: !u.isActive } : u
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-left" size={24} color="#f1c40f" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>User Control Center</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {users.map((user) => {
          const isExpanded = selectedUser === user.id;

          return (
            <View key={user.id} style={[styles.userCard, !user.isActive && styles.disabledCard]}>
              <TouchableOpacity 
                style={styles.cardMain}
                onPress={() => setSelectedUser(isExpanded ? null : user.id)}
                activeOpacity={0.7}
              >
                {/* AVATAR WITH ONLINE STATUS INDICATOR */}
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
                  {user.isOnline && <View style={styles.onlineDot} />}
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.nameRow}>
                    <Text style={[styles.userName, !user.isActive && styles.disabledText]}>
                      {user.name}
                    </Text>
                    {!user.isActive && (
                      <View style={styles.suspendedBadge}>
                        <Text style={styles.suspendedText}>SUSPENDED</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.userEmail}>{user.isOnline ? 'Active Now' : 'Offline'}</Text>
                </View>
                
                <Icon name={isExpanded ? "chevron-up" : "chevron-down"} size={20} color="#888" />
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.expandedContent}>
                  <View style={styles.divider} />
                  
                  {/* ACCOUNT CONTROL FEATURE */}
                  <View style={styles.controlRow}>
                    <View>
                      <Text style={styles.controlTitle}>Account Status</Text>
                      <Text style={styles.controlSub}>Allow user to log in and access tasks</Text>
                    </View>
                    <Switch
                      trackColor={{ false: "#3e3e3e", true: "#f1c40f50" }}
                      thumbColor={user.isActive ? "#f1c40f" : "#f4f3f4"}
                      onValueChange={() => toggleUserActive(user.id)}
                      value={user.isActive}
                    />
                  </View>

                  <View style={styles.divider} />

                  {/* QUICK STATS SUMMARY */}
                  <View style={styles.miniStats}>
                    <View style={styles.miniStatItem}>
                      <Icon name="briefcase-check" size={16} color="#f1c40f" />
                      <Text style={styles.miniStatText}>{user.tasksDone} Tasks</Text>
                    </View>
                    <View style={styles.miniStatItem}>
                      <Icon name="calendar-remove" size={16} color="#e74c3c" />
                      <Text style={styles.miniStatText}>{user.leavesTaken} Leaves</Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f14' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 20, backgroundColor: '#1c1c34' },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  listContent: { padding: 20 },
  userCard: { backgroundColor: '#1c1c34', padding: 15, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: '#252545' },
  disabledCard: { opacity: 0.8, backgroundColor: '#16162a', borderColor: '#e74c3c30' },
  cardMain: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 45, height: 45, borderRadius: 23, backgroundColor: '#252545', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  avatarText: { color: '#f1c40f', fontWeight: 'bold', fontSize: 18 },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: '#2ecc71', borderWidth: 2, borderColor: '#1c1c34' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  userName: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  disabledText: { color: '#888', textDecorationLine: 'line-through' },
  userEmail: { color: '#666', fontSize: 12, marginTop: 2 },
  suspendedBadge: { backgroundColor: '#e74c3c20', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  suspendedText: { color: '#e74c3c', fontSize: 8, fontWeight: 'bold' },
  
  // Expanded Content
  expandedContent: { marginTop: 5 },
  divider: { height: 1, backgroundColor: '#ffffff08', marginVertical: 12 },
  controlRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  controlTitle: { color: '#fff', fontSize: 13, fontWeight: 'bold' },
  controlSub: { color: '#666', fontSize: 11, marginTop: 2 },
  miniStats: { flexDirection: 'row', gap: 20, marginTop: 5 },
  miniStatItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miniStatText: { color: '#aaa', fontSize: 12 },
});