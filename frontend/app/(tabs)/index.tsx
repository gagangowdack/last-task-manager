import React, { useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { TaskContext } from '@/context/TaskContext';
import TopNavbar from '@/components/TopNavbar';
import TaskCard from '@/components/TaskCard';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';

export default function DashboardScreen(): JSX.Element {
  const { tasks } = useContext(TaskContext);

  const [userName, setUserName] = useState<string>('');

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          const user = JSON.parse(storedUser);
          setUserName(user.name);
        }
      } catch (error) {
        console.error('Failed to load user', error);
      }
    };

    loadUser();
  }, []);

  const pending = tasks.filter(t => t.status === 'Pending').length;
  const progress = tasks.filter(t => t.status === 'In Progress').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;

  return (
    <View style={styles.root}>
      <TopNavbar />

      <ScrollView contentContainerStyle={styles.container}>

        {/* WELCOME */}
        <Text style={styles.welcome}>
          Welcome{userName ? `, ${userName}` : ''}
        </Text>

        {/* STATS CARD */}
        <View style={styles.statsCard}>
          <View style={styles.circleWrap}>
            <View style={styles.circle}>
              <Text style={styles.total}>{tasks.length}</Text>
              <Text style={styles.totalLabel}>TOTAL TASKS</Text>
            </View>
          </View>

          <View style={styles.statusList}>
            <StatusRow label="Pending" value={pending} color="#f5a623" />
            <StatusRow label="In Progress" value={progress} color="#4aa3ff" />
            <StatusRow label="Completed" value={completed} color="#2ecc71" />
          </View>
        </View>

        {/* FILTER CARD */}
        <View style={styles.filterCard}>
          <View style={styles.filterRow}>
            <View style={styles.filterBox}>
              <Text style={styles.filterLabel}>STATUS</Text>
              <View style={styles.select}>
                <Text style={styles.selectText}>All Statuses</Text>
              </View>
            </View>

            <View style={styles.filterBox}>
              <Text style={styles.filterLabel}>SEARCH</Text>
              <TextInput
                placeholder="Search tasks..."
                placeholderTextColor="#777"
                style={styles.searchInput}
              />
            </View>
          </View>

          <View style={styles.filterButtons}>
            <TouchableOpacity style={styles.primaryBtn}>
              <Icon name="filter" size={16} color="#fff" />
              <Text style={styles.btnText}>Apply Filters</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn}>
              <Icon name="refresh" size={16} color="#fff" />
              <Text style={styles.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SORT CARD */}
        <View style={styles.sortCard}>
          <Text style={styles.filterLabel}>SORT BY</Text>

          <View style={styles.sortRow}>
            <View style={styles.select}>
              <Text style={styles.selectText}>Status</Text>
            </View>

            <TouchableOpacity style={styles.primaryBtn}>
              <Icon name="sort" size={16} color="#fff" />
              <Text style={styles.btnText}>Apply Sort</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TASK LIST */}
        <View style={styles.taskSection}>
          <View style={styles.taskHeader}>
            <Text style={styles.taskHeaderText}>
              IN PROGRESS {progress} task(s)
            </Text>
          </View>

          {tasks.length === 0 ? (
            <Text style={styles.empty}>No tasks found</Text>
          ) : (
            tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </View>

      </ScrollView>
    </View>
  );
}

/* ---------- SMALL COMPONENT ---------- */

function StatusRow({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={styles.statusRow}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.statusText}>{label}</Text>
      <Text style={styles.statusValue}>{value}</Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  welcome: {
    color: '#ffe6a7',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  statsCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 20,
    flexDirection: 'row',
    marginBottom: 20,
  },

  circleWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#4aa3ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  total: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  totalLabel: { color: '#aaa', fontSize: 10 },

  statusList: { flex: 1, justifyContent: 'space-between' },

  statusRow: {
    backgroundColor: '#2a2a45',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  statusText: { color: '#fff', flex: 1 },
  statusValue: { color: '#ffe6a7', fontWeight: 'bold' },

  filterCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },

  filterRow: { flexDirection: 'row', gap: 10 },
  filterBox: { flex: 1 },

  filterLabel: {
    color: '#ffe6a7',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  select: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 14,
  },

  selectText: { color: '#fff' },

  searchInput: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
  },

  filterButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  primaryBtn: {
    flex: 1,
    backgroundColor: '#6c63ff',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  secondaryBtn: {
    flex: 1,
    backgroundColor: '#5a5a5a',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  btnText: { color: '#fff', fontWeight: 'bold' },

  sortCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
  },

  sortRow: { flexDirection: 'row', gap: 10 },

  taskSection: {
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 16,
  },

  taskHeader: {
    backgroundColor: '#3498db',
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 12,
  },

  taskHeaderText: { color: '#fff', fontWeight: 'bold' },

  empty: { color: '#aaa', textAlign: 'center', marginTop: 20 },
});
