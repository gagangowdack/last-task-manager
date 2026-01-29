import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function ProjectPage() {
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <View style={styles.container}>
      {/* HEADER SECTION (Top Navigation from Image) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-left" size={24} color="#f1c40f" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Project Management</Text>
        <TouchableOpacity onPress={() => router.replace('/')}>
          <Icon name="logout" size={24} color="#e74c3c" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* CREATE NEW PROJECT CARD */}
        <View style={styles.formCard}>
          <View style={styles.cardHeader}>
            <Icon name="plus-circle-outline" size={20} color="#f1c40f" />
            <Text style={styles.cardTitle}>Create New Project</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Project Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter a descriptive project name"
              placeholderTextColor="#666"
              value={projectName}
              onChangeText={setProjectName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe the project goals, scope, and objectives"
              placeholderTextColor="#666"
              multiline
              numberOfLines={4}
              value={description}
              onChangeText={setDescription}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Start Date</Text>
              <TouchableOpacity style={styles.datePicker}>
                <Text style={styles.dateText}>01/23/2026</Text>
                <Icon name="calendar" size={16} color="#f1c40f" />
              </TouchableOpacity>
            </View>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Status</Text>
              <TouchableOpacity style={styles.datePicker}>
                <Text style={styles.dateText}>Active</Text>
                <Icon name="chevron-down" size={16} color="#f1c40f" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.uploadArea}>
            <Icon name="cloud-upload-outline" size={30} color="#3498db" />
            <Text style={styles.uploadText}>Drag & drop files here or click to browse</Text>
            <Text style={styles.uploadSubText}>Max: 50MB (Images, PDFs, Docs)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.createBtn}>
            <Icon name="check-bold" size={18} color="#000" />
            <Text style={styles.createBtnText}>Create New Project</Text>
          </TouchableOpacity>
        </View>

        {/* ALL PROJECTS SECTION */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>All Projects</Text>
          <TouchableOpacity style={styles.filterBtn}>
            <Icon name="filter-variant" size={18} color="#f1c40f" />
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>
        </View>

        {/* PROJECT CARD (Based on "Avaio Production" from Image) */}
        <View style={styles.projectCard}>
          <View style={styles.projectTopRow}>
            <View style={styles.activeBadge}>
              <View style={styles.activeDot} />
              <Text style={styles.activeText}>Active</Text>
            </View>
            <TouchableOpacity><Icon name="dots-vertical" size={20} color="#888" /></TouchableOpacity>
          </View>

          <Text style={styles.projectTitle}>Avaio Production</Text>
          <Text style={styles.projectDescription}>
            1. to complete short film to do a podcast
          </Text>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Icon name="account-group-outline" size={16} color="#ccc" />
              <Text style={styles.statText}>2 members</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="clipboard-list-outline" size={16} color="#ccc" />
              <Text style={styles.statText}>3 tasks</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="file-document-outline" size={16} color="#ccc" />
              <Text style={styles.statText}>0 files</Text>
            </View>
          </View>

          <View style={styles.actionButtonsRow}>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#3498db' }]}>
              <Icon name="eye-outline" size={16} color="#fff" />
              <Text style={styles.actionBtnText}>View</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#9b59b6' }]}>
              <Icon name="pencil-outline" size={16} color="#fff" />
              <Text style={styles.actionBtnText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#e74c3c' }]}>
              <Icon name="delete-outline" size={16} color="#fff" />
              <Text style={styles.actionBtnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f14',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#1c1c34',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
  },
  formCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#252545',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  cardTitle: {
    color: '#f1c40f',
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    color: '#ccc',
    fontSize: 12,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#252545',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#3a3a5a',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  datePicker: {
    backgroundColor: '#252545',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a5a',
  },
  dateText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadArea: {
    backgroundColor: '#0f0f14',
    borderWidth: 2,
    borderColor: '#3498db',
    borderStyle: 'dashed',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  uploadText: {
    color: '#ccc',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
  },
  uploadSubText: {
    color: '#666',
    fontSize: 10,
    marginTop: 4,
  },
  createBtn: {
    backgroundColor: '#f1c40f',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    gap: 8,
  },
  createBtnText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#f1c40f',
    fontSize: 18,
    fontWeight: 'bold',
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  filterText: {
    color: '#f1c40f',
    fontSize: 14,
  },
  projectCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
  },
  projectTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2ecc7120',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2ecc71',
  },
  activeText: {
    color: '#2ecc71',
    fontSize: 11,
    fontWeight: 'bold',
  },
  projectTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  projectDescription: {
    color: '#aaa',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ffffff10',
    marginBottom: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    color: '#ccc',
    fontSize: 11,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    gap: 5,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});