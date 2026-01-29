import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TopNavbar(): JSX.Element {
  const [open, setOpen] = useState(false);

  const goTo = (path: string) => {
    setOpen(false);
    router.push(path as any);
  };

  const handleLogout = () => {
    setOpen(false);
    router.replace('/login');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.wrapper}>
        {/* TOP BAR */}
        <View style={styles.topBar}>
          {/* LEFT TITLE */}
          <Text style={styles.title}>Task Manager</Text>

          {/* RIGHT ICONS */}
          <View style={styles.rightIcons}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push('/notifications')}
            >
              <Icon name="bell-outline" size={22} color="#ffe6a7" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => setOpen(!open)}
            >
              <Icon name="menu" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* DROPDOWN MENU */}
        {open && (
          <View style={styles.menu}>
            {/* <MenuItem text="Tasks" onPress={() => goTo('/tasks')} /> */}
            <MenuItem text="Attendance" onPress={() => goTo('/attendance')} />
            <MenuItem text="Apply Leave" onPress={() => goTo('/apply-leave')} />

            <View style={styles.divider} />

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

/* ---------- SMALL COMPONENT ---------- */
function MenuItem({
  text,
  onPress,
}: {
  text: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Text style={styles.menuText}>{text}</Text>
    </TouchableOpacity>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#1f1f3a',
  },

  wrapper: {
    backgroundColor: '#1f1f3a',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    zIndex: 100,
  },

  topBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  iconBtn: {
    padding: 4,
  },

  menu: {
    paddingVertical: 8,
  },

  menuItem: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2f2f4f',
  },

  menuText: {
    color: '#fff',
    fontSize: 16,
  },

  divider: {
    height: 1,
    backgroundColor: '#2f2f4f',
    marginVertical: 10,
    marginHorizontal: 20,
  },

  logoutBtn: {
    paddingVertical: 14,
    alignItems: 'center',
  },

  logoutText: {
    color: '#ff6b6b',
    fontSize: 16,
    fontWeight: '600',
  },
});

