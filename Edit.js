import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({ navigation, route }) => {
  const { index, item, datastring } = route.params;
  const [module, setModule] = useState(item.module);
  const [grade, setGrade] = useState(item.grade);
  const [year, setYear] = useState(item.year);
  const [semester, setSemester] = useState(item.semester);
  const [credits, setCredits] = useState(item.credits);

  const saveData = async (mydata) => {
    await AsyncStorage.setItem('gpadata', JSON.stringify(mydata));
    navigation.navigate('Home');
  };

  const onSave = () => {
    if (module.trim() === '') {
      Alert.alert('Missing module code', 'Please enter a module code.');
      return;
    }
    const mydata = JSON.parse(datastring);
    mydata[index] = { module: module.trim().toUpperCase(), grade, year, semester, credits };
    saveData(mydata);
  };

  const onDelete = () => {
    Alert.alert('Are you sure?', '', [
      {
        text: 'Yes',
        onPress: () => {
          const mydata = JSON.parse(datastring);
          mydata.splice(index, 1);
          saveData(mydata);
        },
      },
      { text: 'No' },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Module Code:</Text>
      <TextInput
        style={styles.input}
        value={module}
        maxLength={6}
        autoCapitalize="characters"
        onChangeText={setModule}
      />
      <Text style={styles.label}>Grade:</Text>
      <Picker selectedValue={grade} onValueChange={setGrade}>
        <Picker.Item label="A" value="A" />
        <Picker.Item label="B" value="B" />
        <Picker.Item label="C" value="C" />
        <Picker.Item label="D" value="D" />
        <Picker.Item label="F" value="F" />
      </Picker>
      <Text style={styles.label}>Year:</Text>
      <Picker selectedValue={year} onValueChange={setYear}>
        <Picker.Item label="Year 1" value={1} />
        <Picker.Item label="Year 2" value={2} />
        <Picker.Item label="Year 3" value={3} />
      </Picker>
      <Text style={styles.label}>Semester:</Text>
      <Picker selectedValue={semester} onValueChange={setSemester}>
        <Picker.Item label="Semester 1" value={1} />
        <Picker.Item label="Semester 2" value={2} />
      </Picker>
      <Text style={styles.label}>Credits:</Text>
      <Picker selectedValue={credits} onValueChange={setCredits}>
        <Picker.Item label="1" value={1} />
        <Picker.Item label="2" value={2} />
        <Picker.Item label="3" value={3} />
        <Picker.Item label="4" value={4} />
        <Picker.Item label="5" value={5} />
      </Picker>
      <View style={styles.buttonRow}>
        <View style={styles.button}>
          <Button title="Save" onPress={onSave} />
        </View>
        <View style={styles.button}>
          <Button title="Delete" color="red" onPress={onDelete} />
        </View>
      </View>
    </View>
  );
};

export default Edit;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  input: { borderWidth: 1, borderRadius: 6, padding: 8, marginTop: 5 },
  buttonRow: { flexDirection: 'row', marginTop: 10 },
  button: { flex: 1, margin: 10 },
});
