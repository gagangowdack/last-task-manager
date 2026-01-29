import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Task = {
  id?: number | string;
  title: string;
  description?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
};

type Props = {
  task: Task;
};

export default function TaskCard({ task }: Props) {
  const statusColor =
    task.status === 'Pending'
      ? '#f5a623'
      : task.status === 'In Progress'
      ? '#4aa3ff'
      : '#2ecc71';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {task.title}
        </Text>

        <View style={[styles.badge, { backgroundColor: statusColor }]}>
          <Text style={styles.badgeText}>{task.status}</Text>
        </View>
      </View>

      {task.description ? (
        <Text style={styles.desc} numberOfLines={2}>
          {task.description}
        </Text>
      ) : null}

      <Text style={styles.tapHint}>Tap to view details</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1c1c34',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
  desc: {
    color: '#aaa',
    marginTop: 6,
    fontSize: 13,
  },
  tapHint: {
    color: '#777',
    fontSize: 11,
    marginTop: 8,
  },
});
