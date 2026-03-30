// src/components/TaskCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../utils/colors';

const TaskCard = ({ task, isCompleted, onPress, navigation }) => {
  // console.log('task', task)
  return (
    <TouchableOpacity
      style={[
        styles.card,
        isCompleted && styles.completed
      ]}
      onPress={() => navigation.navigate('TaskDetails', {taskId: task.id})}
      disabled={isCompleted}
    >
      <View style={styles.content}>
        <Text style={[
          styles.title,
          isCompleted && styles.completedText
        ]}>
          {task.title}
        </Text>
        <Text style={styles.duration}>
          {task.duration} min • +{task.xp} XP
        </Text>
      </View>

      {isCompleted ? (
        <TouchableOpacity
          onPress={() => !isCompleted && onPress(task.id)}
          disabled={isCompleted}
        >
          <Text style={styles.check}>✓</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => !isCompleted && onPress(task.id)}
          disabled={isCompleted}
        >
          <View style={styles.circle} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  completed: {
    backgroundColor: colors.greenSoft,
    borderColor: colors.green,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  completedText: {
    color: colors.greenDark,
    textDecorationLine: 'line-through',
  },
  duration: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  check: {
    fontSize: 24,
    color: colors.green,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.textMuted,
    marginLeft: 12,
  },
});

export default TaskCard;