import React, { useState } from 'react';
import { Alert, Button, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Add = ({ navigation, route }) => {
  const [module, setModule] = useState('');
  const [grade, setGrade] = useState('A');
  const [year, setYear] = useState(1);
  const [semester, setSemester] = useState(1);
  const [credits, setCredits] = useState(4);

  const submit = async () => {
    if (module.trim() === '') {
      Alert.alert('Missing module code', 'Please enter a module code.');
      return;
    }
    const mydata = JSON.parse(route.params.datastring);
    mydata.push({ module: module.trim().toUpperCase(), grade, year, semester, credits });
    await AsyncStorage.setItem('gpadata', JSON.stringify(mydata));
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <Text style={styles.label}>Module Code:</Text>
      <TextInput
        style={styles.input}
        maxLength={6}
        autoCapitalize="characters"
        placeholder="Enter module code"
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
      <Button title="Submit" onPress={submit} />
    </View>
  );
};

export default Add;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 10 },
  input: { borderWidth: 1, borderRadius: 6, padding: 8, marginTop: 5 },
});
