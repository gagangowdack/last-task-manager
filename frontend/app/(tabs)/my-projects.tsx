import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import TopNavbar from '@/components/TopNavbar';

export default function MyProjectsScreen(): JSX.Element {
  return (
    <View style={styles.root}>
      <TopNavbar />

      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>My Projects</Text>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>0 Project(s)</Text>
          </View>
        </View>

        <View style={styles.emptyBox}>
          <Text style={styles.emptyTitle}>No Projects Assigned</Text>
          <Text style={styles.emptyText}>
            Contact your project manager to get started.
          </Text>

          <TouchableOpacity style={styles.requestBtn}>
            <Text style={styles.btnText}>+ Request Project Access</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  title: {
    color: '#ffe6a7',
    fontSize: 22,
    fontWeight: 'bold',
  },

  countBadge: {
    backgroundColor: '#2979ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },

  countText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  emptyBox: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },

  emptyTitle: {
    color: '#ffe6a7',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  emptyText: {
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 16,
  },

  requestBtn: {
    backgroundColor: '#6c63ff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
