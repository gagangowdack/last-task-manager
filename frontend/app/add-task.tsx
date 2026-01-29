import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function AddTaskScreen() {
  const [title, setTitle] = useState('');
  const router = useRouter();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Add New Task</Text>

      <TextInput
        placeholder="Task title"
        placeholderTextColor="#777"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TouchableOpacity style={styles.addBtn}>
        <Text style={styles.btnText}>Create Task</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.cancel}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f0f14',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    color: '#ffe6a7',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#1c1c34',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    marginBottom: 16,
  },
  addBtn: {
    backgroundColor: '#6c63ff',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
  cancel: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 14,
  },
});
