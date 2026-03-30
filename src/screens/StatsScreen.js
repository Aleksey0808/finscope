// src/screens/StatsScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import colors from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const StatsScreen = () => {
  const { xp, coins, streak, level } = useAppContext();

  const progressToNextLevel = xp % 100;
  const xpForNext = 100 - progressToNextLevel;

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
    <SafeAreaView style={styles.safe}>
      <Header title="Statistics" />

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <View style={styles.wrapper}>
            <Text style={styles.label}>Level</Text>
            <Text style={styles.value}>{level}</Text>
          </View>
          <Image style={styles.icon} source={require('../../assets/icons/level.png')} />
        </View>

        <View style={styles.card}>
          <View style={styles.wrapper}>
            <Text style={styles.label}>Total XP</Text>
            <Text style={styles.value}>{xp}</Text>
            <Text style={styles.sub}>
              {progressToNextLevel}% to level {level + 1}
            </Text>
          </View>
          <Image style={styles.icon} source={require('../../assets/icons/star.png')} />
        </View>

        <View style={styles.card}>
          <View style={styles.wrapper}>
            <Text style={styles.label}>Current Streak</Text>
            <Text style={styles.value}>{streak} days</Text>
          </View>
          <Image style={styles.icon} source={require('../../assets/icons/day.png')} />
        </View>

        <View style={styles.card}>
          <View style={styles.wrapper}>
            <Text style={styles.label}>Coins</Text>
            <Text style={styles.value}>{coins}</Text>
          </View>
          <Image style={styles.icon} source={require('../../assets/icons/coin.png')} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: colors.sky,
  },
  wrapper: {
    alignItems: 'flex-start'
  },
  label: {
    fontSize: 18,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  value: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  icon: {
    height: 60,
    width: 60
  },
  sub: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 4,
  },
});

export default StatsScreen;