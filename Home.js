import React, { useState, useCallback } from 'react';
import { Alert, Button, SectionList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { datasource, gradePoints, gradeColors } from './Data.js';

const SORTS = [
  { key: 'none', label: 'Default' },
  { key: 'grade', label: 'Grade' },
  { key: 'module', label: 'Alphabetical' },
];

// Credit-weighted GPA = sum(grade points x credits) / sum(credits)
const calcGPA = (list) => {
  const credits = list.reduce((sum, m) => sum + m.credits, 0);
  const points = list.reduce((sum, m) => sum + gradePoints[m.grade] * m.credits, 0);
  return { credits, gpa: credits === 0 ? 0 : points / credits };
};

const Home = ({ navigation }) => {
  const [mydata, setMydata] = useState([]);
  const [sortMode, setSortMode] = useState('none');
  const [yearFilter, setYearFilter] = useState('all');
  const [semFilter, setSemFilter] = useState('all');

  const getData = async () => {
    const saved = JSON.parse((await AsyncStorage.getItem('gpadata')) || 'null');
    setMydata(saved || datasource);
  };

  // Reload every time Home comes back into focus (after Add/Edit)
  useFocusEffect(useCallback(() => { getData(); }, []));

  // One section per Year + Semester that has modules and passes the filters
  const sections = [];
  [1, 2, 3].forEach((year) => {
    [1, 2].forEach((semester) => {
      if (yearFilter !== 'all' && yearFilter !== year) return;
      if (semFilter !== 'all' && semFilter !== semester) return;

      // originalIndex keeps Edit correct when the list is filtered or sorted
      const items = mydata
        .map((m, i) => ({ ...m, originalIndex: i }))
        .filter((m) => m.year === year && m.semester === semester);
      if (items.length === 0) return;

      if (sortMode === 'grade') items.sort((a, b) => gradePoints[b.grade] - gradePoints[a.grade]);
      if (sortMode === 'module') items.sort((a, b) => a.module.localeCompare(b.module));

      const { gpa, credits } = calcGPA(items);
      sections.push({
        title: `Year ${year} • Semester ${semester}`,
        summary: `${credits} credits • GPA ${gpa.toFixed(2)}`,
        data: items,
      });
    });
  });

  // GPA of whatever is currently shown
  const showGPA = () => {
    const shown = sections.flatMap((s) => s.data);
    if (shown.length === 0) {
      Alert.alert('No modules', 'There are no modules to calculate.');
      return;
    }
    const { gpa, credits } = calcGPA(shown);
    Alert.alert(
      'GPA Result',
      `Modules: ${shown.length}\nTotal credits: ${credits}\nWeighted GPA: ${gpa.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar />

      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort:</Text>
        {SORTS.map((s) => (
          <TouchableOpacity
            key={s.key}
            style={[styles.sortButton, sortMode === s.key && styles.sortButtonActive]}
            onPress={() => setSortMode(s.key)}
          >
            <Text style={sortMode === s.key && styles.sortTextActive}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.filterRow}>
        <View style={styles.filterBox}>
          <Text style={styles.filterLabel}>Year</Text>
          <View style={styles.picker}>
            <Picker selectedValue={yearFilter} onValueChange={setYearFilter}>
              <Picker.Item label="All Years" value="all" />
              <Picker.Item label="Year 1" value={1} />
              <Picker.Item label="Year 2" value={2} />
              <Picker.Item label="Year 3" value={3} />
            </Picker>
          </View>
        </View>
        <View style={styles.filterBox}>
          <Text style={styles.filterLabel}>Semester</Text>
          <View style={styles.picker}>
            <Picker selectedValue={semFilter} onValueChange={setSemFilter}>
              <Picker.Item label="All Semesters" value="all" />
              <Picker.Item label="Semester 1" value={1} />
              <Picker.Item label="Semester 2" value={2} />
            </Picker>
          </View>
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.originalIndex.toString()}
        ListEmptyComponent={<Text style={styles.empty}>No modules found.</Text>}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionSummary}>{section.summary}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.row, { backgroundColor: gradeColors[item.grade] }]}
            onPress={() =>
              navigation.navigate('Edit', {
                index: item.originalIndex,
                item,
                datastring: JSON.stringify(mydata),
              })
            }
          >
            <View>
              <Text style={styles.moduleText}>Module: {item.module}</Text>
              <Text style={styles.creditText}>Credits: {item.credits}</Text>
            </View>
            <Text style={styles.gradeText}>Grade: {item.grade}</Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.button}>
        <Button
          title="Add New Module"
          onPress={() => navigation.navigate('Add', { datastring: JSON.stringify(mydata) })}
        />
      </View>
      <View style={styles.button}>
        <Button title="Calculate GPA" onPress={showGPA} />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },

  sortRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  sortLabel: { width: 50, fontSize: 16, fontWeight: '600' },
  sortButton: { flex: 1, borderWidth: 1, borderRadius: 6, padding: 6, marginHorizontal: 3, alignItems: 'center' },
  sortButtonActive: { backgroundColor: 'dodgerblue', borderColor: 'dodgerblue' },
  sortTextActive: { color: 'white', fontWeight: '600' },

  filterRow: { flexDirection: 'row', marginBottom: 6 },
  filterBox: { flex: 1, marginHorizontal: 3 },
  filterLabel: { fontWeight: '600', marginBottom: 2 },
  picker: { borderWidth: 1, borderRadius: 6, overflow: 'hidden' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'aliceblue',
    borderRadius: 6,
    padding: 8,
    marginVertical: 4,
  },
  sectionTitle: { fontWeight: 'bold', color: 'navy' },
  sectionSummary: { fontSize: 12, color: 'navy' },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 6,
  },
  moduleText: { fontSize: 16, fontWeight: '600' },
  creditText: { fontSize: 12, color: 'dimgray' },
  gradeText: { fontSize: 16, fontWeight: 'bold' },

  empty: { textAlign: 'center', marginVertical: 20, color: 'gray' },
  button: { marginVertical: 5 },
});
