// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import SkillCard from '../components/SkillCard';
import TaskCard from '../components/TaskCard';
import colors from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const HomeScreen = ({ navigation }) => {
  const {
    skills,
    selectedSkill,
    setSelectedSkill,
    completeTask,
    isTaskCompletedToday
  } = useAppContext();

  const currentSkill = skills.find(s => s.id === selectedSkill) || skills[0];

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <Header title="Daily Growth" />

        <View style={styles.wrapper}>
          <TouchableOpacity
            onPress={() => navigation.navigate('AllTasks')}
            style={{ backgroundColor: colors.sky, borderRadius: 12, padding: 12 }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>
              View All Tasks
            </Text>
          </TouchableOpacity>
        </View>

        <View>
          <FlatList
            data={skills}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.skillsList}
            renderItem={({ item }) => (
              <SkillCard
                skill={item}
                isSelected={item.id === selectedSkill}
                onPress={setSelectedSkill}
              />
            )}
          />
        </View>

        <Text style={styles.sectionTitle}>Today's tasks</Text>

        <View style={styles.wrapperList}>
          <FlatList
            data={currentSkill.tasks}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.taskList}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TaskCard
                task={item}
                isCompleted={isTaskCompletedToday(item.id)}
                onPress={completeTask}
                navigation={navigation}
              />
            )}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  wrapper: {
    alignItems: 'flex-end',
    marginTop: 20,
    paddingHorizontal: 10,
  },
  skillsList: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
    marginLeft: 20,
  },
  wrapperList: {
    backgroundColor: '#000',
    borderRadius: 24,
    overflow: 'hidden',
    flex: 1,
  },
  taskList: {
    paddingBottom: 80,
    paddingHorizontal: 20,
  },
});

export default HomeScreen;
