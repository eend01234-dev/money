// screens/HomeScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ route, navigation }) {
  // SchoolSelectScreen에서 navigation.replace('Home', { schoolName: school }) 로 보낸 값
  const schoolName = route?.params?.schoolName || '학교 미선택';

  const goSelectSchoolAgain = () => {
    navigation.replace('SchoolSelect');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>홈 화면</Text>

      <Text style={styles.label}>선택한 학교</Text>
      <Text style={styles.school}>{schoolName}</Text>

      <TouchableOpacity
        style={styles.changeBtn}
        onPress={goSelectSchoolAgain}
      >
        <Text style={styles.changeBtnText}>학교 다시 선택하기</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
  },
  school: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  changeBtn: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
    alignItems: 'center',
  },
  changeBtnText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
