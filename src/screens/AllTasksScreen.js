// src/screens/AllTasksScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import TaskCard from '../components/TaskCard';
import colors from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const AllTasksScreen = ({ navigation }) => {
  const { selectedSkill, skills, completeTask, isTaskCompletedToday } = useAppContext();

  const currentSkill = skills.find(s => s.id === selectedSkill) || skills[0];
  const allTasks = skills.flatMap(item => item.tasks);
  // console.log('allTasks', allTasks)

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
    <SafeAreaView style={styles.safe}>
      <Header title="All Tasks" back={true} navigation={navigation} />

      <FlatList
        data={allTasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            isCompleted={isTaskCompletedToday(item.id)}
            onPress={completeTask}
          />
        )}
      />
    </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  safe: { 
    flex: 1 
  },
  list: {
    padding: 20,
    paddingBottom: 40,
  },
});

export default AllTasksScreen;