// src/screens/TaskDetailsScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import colors from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const TaskDetailsScreen = ({ route, navigation }) => {
  const { taskId } = route.params;
  const { selectedSkill, skills } = useAppContext();

  const currentSkill = skills.find(s => s.id === selectedSkill) || skills[0];
  const task = currentSkill.tasks.find(t => t.id === taskId);

  if (!task) {
    return (
      <View style={styles.container}>
        <Header title="Task" />
        <Text style={styles.error}>Task not found</Text>
      </View>
    );
  }

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
    <SafeAreaView style={styles.safe}>
      <Header title="Task Details" back={true} navigation={navigation} />

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>{task.title}</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Duration:</Text>
            <Text style={styles.value}>{task.duration} minutes</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>XP Reward:</Text>
            <Text style={styles.value}>+{task.xp} XP</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Coins Reward:</Text>
            <Text style={styles.value}>+{Math.floor(task.xp / 2)}</Text>
          </View>

          <Text style={styles.tip}>
            Tip: Complete this task daily to maintain your streak and level up faster.
          </Text>
        </View>
      </ScrollView>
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
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  tip: {
    marginTop: 24,
    fontSize: 14,
    color: colors.textMuted,
    lineHeight: 20,
  },
  error: {
    fontSize: 18,
    color: colors.danger,
    textAlign: 'center',
    marginTop: 40,
  },
});

export default TaskDetailsScreen;