import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  Alert,
} from 'react-native';

import TopNavbar from '@/components/TopNavbar';

const API_URL = 'http://192.168.29.115:3307/api'; // your backend IP

export default function ProfileScreen(): JSX.Element {
  const [editMode, setEditMode] = useState(false);
  const [logoutVisible, setLogoutVisible] = useState(false);

  const [employeeId, setEmployeeId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  /* ===== LOAD LOGGED-IN USER ===== */
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = await AsyncStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setEmployeeId(user.employeeId || '');
        setName(user.name || '');
        setEmail(user.email || '');
        setPhone(user.phone || '');
        setAddress(user.address || '');
      }
    };
    loadUser();
  }, []);

  /* ===== SAVE PROFILE (DB + LOCAL) ===== */
  const handleSaveProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        Alert.alert('Error', 'Session expired. Please login again.');
        return;
      }

      const res = await fetch(`${API_URL}/users/update-profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          address,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        Alert.alert('Error', data.message || 'Update failed');
        return;
      }

      // update local storage with backend response
      await AsyncStorage.setItem('user', JSON.stringify(data.user));

      setEditMode(false);
      Alert.alert('Success', 'Profile updated successfully');

    } catch (error) {
      Alert.alert('Error', 'Server not reachable');
    }
  };

  /* ===== PASSWORD VALIDATION (UI ONLY) ===== */
  const handlePasswordSave = () => {
    if (newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    setPasswordError('');
    Alert.alert('Success', 'Password updated (UI only)');
  };

  /* ===== LOGOUT ===== */
  const handleLogout = async () => {
    await AsyncStorage.clear();
    setLogoutVisible(false);
    Alert.alert('Logged out');
  };

  return (
    <View style={styles.root}>
      <TopNavbar onLogout={() => setLogoutVisible(true)} />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/300' }}
            style={styles.avatar}
          />

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => setEditMode(!editMode)}
          >
            <Text style={styles.editText}>
              {editMode ? 'Cancel Edit' : 'Edit Profile'}
            </Text>
          </TouchableOpacity>

          <ProfileField label="FULL NAME" value={name} editable={editMode} onChange={setName} />
          <ProfileField label="EMPLOYEE ID" value={employeeId} editable={false} />
          <ProfileField label="EMAIL" value={email} editable={editMode} onChange={setEmail} />
          <ProfileField label="PHONE" value={phone} editable={editMode} onChange={setPhone} />
          <ProfileField
            label="ADDRESS"
            value={address}
            editable={editMode}
            onChange={setAddress}
            multiline
          />

          {editMode && (
            <TouchableOpacity style={styles.saveBtn} onPress={handleSaveProfile}>
              <Text style={styles.btnText}>Save Profile</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* CHANGE PASSWORD */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Change Password</Text>

          <TextInput
            placeholder="Current Password"
            style={styles.passwordInput}
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />

          <TextInput
            placeholder="New Password"
            style={styles.passwordInput}
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />

          <TextInput
            placeholder="Confirm New Password"
            style={styles.passwordInput}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          {passwordError !== '' && (
            <Text style={styles.errorText}>{passwordError}</Text>
          )}

          <TouchableOpacity style={styles.saveBtn} onPress={handlePasswordSave}>
            <Text style={styles.btnText}>Save Password</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* LOGOUT MODAL */}
      <Modal transparent visible={logoutVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Logout?</Text>
            <Text style={styles.modalText}>Are you sure?</Text>

            <View style={styles.modalRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setLogoutVisible(false)}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.logoutBtn}
                onPress={handleLogout}
              >
                <Text style={styles.btnText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ===== REUSABLE FIELD ===== */
function ProfileField({ label, value, editable, onChange, multiline }: any) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        editable={editable}
        onChangeText={onChange}
        multiline={multiline}
        style={[styles.input, !editable && { opacity: 0.7 }]}
      />
    </View>
  );
}

/* ===== STYLES (UNCHANGED) ===== */
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },
  card: { backgroundColor: '#1c1c34', borderRadius: 20, padding: 22, marginBottom: 22 },
  avatar: { width: 110, height: 110, borderRadius: 55, alignSelf: 'center', borderWidth: 4, borderColor: '#6c63ff' },
  editBtn: { backgroundColor: '#2a2a45', padding: 10, borderRadius: 12, marginTop: 14, alignItems: 'center' },
  editText: { color: '#ffe6a7', fontWeight: 'bold' },
  field: { marginTop: 14 },
  label: { color: '#b5b5b5', fontSize: 12, marginBottom: 6, fontWeight: '600' },
  input: { backgroundColor: '#12121c', borderRadius: 12, padding: 16, color: '#fff', fontSize: 15 },
  sectionTitle: { color: '#ffe6a7', fontSize: 18, fontWeight: 'bold' },
  passwordInput: { backgroundColor: '#0e0e16', borderRadius: 14, padding: 18, color: '#fff', marginBottom: 12 },
  saveBtn: { backgroundColor: '#6c63ff', padding: 14, borderRadius: 14, alignItems: 'center', marginTop: 16 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  errorText: { color: '#ff6b6b' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#1c1c34', padding: 20, borderRadius: 16, width: '80%' },
  modalTitle: { color: '#ffe6a7', fontSize: 18, fontWeight: 'bold' },
  modalText: { color: '#aaa', marginVertical: 10 },
  modalRow: { flexDirection: 'row', gap: 10 },
  cancelBtn: { flex: 1, backgroundColor: '#555', padding: 12, borderRadius: 12, alignItems: 'center' },
  logoutBtn: { flex: 1, backgroundColor: '#ff6b6b', padding: 12, borderRadius: 12, alignItems: 'center' },
});
