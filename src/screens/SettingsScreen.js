// src/screens/SettingsScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Linking } from 'react-native';
import { useAppContext } from '../context/AppContext';
import Header from '../components/Header';
import colors from '../utils/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const SettingsScreen = () => {
  const { resetProgress } = useAppContext();

  const handlePolicyPress = () => {
    Linking.openURL('https://vnikplay.icu/jugab-policy');
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'All XP, coins, streak, tasks and settings will be deleted. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            Alert.alert('Success', 'Progress reset');
          }
        }
      ]
    );
  };

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
    <SafeAreaView style={styles.safe}>
      <Header title="Settings" />

      <View style={styles.content}>
        <TouchableOpacity style={styles.buttonPolicy} onPress={handlePolicyPress}>
          <Text style={styles.buttonText}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleReset}>
          <Text style={styles.buttonText}>Reset All Progress</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          This will clear everything and start fresh.
        </Text>
      </View>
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
    marginTop: 20,
  },
  button: {
    backgroundColor: colors.danger,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonPolicy: {
    backgroundColor: colors.borderDark,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  note: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default SettingsScreen;