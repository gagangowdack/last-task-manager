import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TopNavbar from '@/components/TopNavbar';

export default function NotificationsScreen(): JSX.Element {
  return (
    <View style={styles.root}>
      <TopNavbar />

      <View style={styles.container}>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.sub}>No new notifications</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#ffe6a7',
    fontSize: 20,
    fontWeight: 'bold',
  },
  sub: {
    color: '#aaa',
    marginTop: 6,
  },
});
