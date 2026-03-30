// src/context/AppContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { skillsData } from '../data/skillsData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [completedTasks, setCompletedTasks] = useState({});
  const [xp, setXp] = useState(0);
  const [coins, setCoins] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lastActiveDate, setLastActiveDate] = useState(null);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const saved = await AsyncStorage.multiGet([
        'selectedSkill',
        'completedTasks',
        'xp',
        'coins',
        'streak',
        'lastActiveDate',
        'level'
      ]);

      const data = Object.fromEntries(saved.map(([k, v]) => [k, v ? JSON.parse(v) : null]));

      setSelectedSkill(data.selectedSkill || skillsData[0].id);
      setCompletedTasks(data.completedTasks || {});
      setXp(data.xp || 0);
      setCoins(data.coins || 0);
      setStreak(data.streak || 0);
      setLastActiveDate(data.lastActiveDate);
      setLevel(data.level || 1);
    } catch (e) {
      console.log('Load error:', e);
    }
  };

  const saveData = async () => {
    try {
      await AsyncStorage.multiSet([
        ['selectedSkill', JSON.stringify(selectedSkill)],
        ['completedTasks', JSON.stringify(completedTasks)],
        ['xp', JSON.stringify(xp)],
        ['coins', JSON.stringify(coins)],
        ['streak', JSON.stringify(streak)],
        ['lastActiveDate', JSON.stringify(lastActiveDate)],
        ['level', JSON.stringify(level)]
      ]);
    } catch (e) {
      console.log('Save error:', e);
    }
  };

  useEffect(() => {
    if (selectedSkill) saveData();
  }, [selectedSkill, completedTasks, xp, coins, streak, lastActiveDate, level]);

  const checkStreak = () => {
    if (!lastActiveDate) return;

    const today = new Date().toDateString();
    const last = new Date(lastActiveDate).toDateString();

    if (today === last) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const wasYesterday = yesterday.toDateString() === last;

    if (wasYesterday) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(1);
    }

    setLastActiveDate(new Date().toISOString());
  };

  useEffect(() => {
    checkStreak();
  }, []);

  const completeTask = (taskId) => {
    const today = new Date().toDateString();
    setCompletedTasks(prev => ({
      ...prev,
      [today]: {
        ...(prev[today] || {}),
        [taskId]: true
      }
    }));

    const task = skillsData
      .find(s => s.id === selectedSkill)
      ?.tasks.find(t => t.id === taskId);

    if (task) {
      setXp(prev => prev + task.xp);
      setCoins(prev => prev + Math.floor(task.xp / 2));
      setLevel(Math.floor((xp + task.xp) / 100) + 1);
    }
  };

  const isTaskCompletedToday = (taskId) => {
    const today = new Date().toDateString();
    return !!completedTasks[today]?.[taskId];
  };

  const resetProgress = async () => {
    setSelectedSkill(skillsData[0].id);
    setCompletedTasks({});
    setXp(0);
    setCoins(0);
    setStreak(0);
    setLastActiveDate(null);
    setLevel(1);
    await AsyncStorage.clear();
  };

  const value = {
    selectedSkill,
    setSelectedSkill,
    completedTasks,
    xp,
    coins,
    streak,
    level,
    completeTask,
    isTaskCompletedToday,
    resetProgress,
    skills: skillsData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);