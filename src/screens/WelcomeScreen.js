import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../utils/colors';
import LinearGradient from 'react-native-linear-gradient';

const { width: SCREEN_W } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);

  const stepsData = useMemo(() => [
    {
      title: 'Welcome',
      image: require('../../assets/icons/succes.png'),
      text: 'Success starts with consistency. Build powerful daily habits, complete meaningful tasks, and watch your progress grow step by step.',
    },
    {
      title: 'Daily Growth 24/7',
      image: require('../../assets/icons/every.png'),
      text: 'Improve every single day. Track your skills, complete focused challenges, and develop yourself continuously — anytime, anywhere.',
    },
  ], []);

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.replace('Home');
    }
  };

  const handleSkip = () => {
    navigation.replace('Home');
  };

  const progress = (step + 1) / stepsData.length;

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
    <SafeAreaView style={styles.safe}>
      {/* TOP BADGE */}
      <View style={styles.topRow}>

        <TouchableOpacity onPress={handleSkip} activeOpacity={0.85} style={styles.skipBtn}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <Text style={styles.stepTitle}>
          {stepsData[step].title}
        </Text>

        {/* IMAGE FRAME */}
        <View style={styles.imageFrame}>
          <View style={styles.imageInner}>
            <Image source={stepsData[step].image} style={styles.stepImage} />
          </View>
        </View>

        <Text style={styles.stepText}>
          {stepsData[step].text}
        </Text>

        {/* PROGRESS BAR */}
        <View style={styles.progressWrap}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          {/* <Text style={styles.progressText}>
            {step + 1}/{stepsData.length}
          </Text> */}
        </View>
      </ScrollView>

      {/* BUTTON */}
      <TouchableOpacity style={styles.startButton} onPress={handleNext} activeOpacity={0.9}>
        <View style={styles.startButtonInner}>
          <Text style={styles.startButtonText}>
            {step === stepsData.length - 1 ? 'Get Started' : 'Next'}
          </Text>
         
        </View>
      </TouchableOpacity>

      <View style={{ height: 14 }} />
    </SafeAreaView>
    </LinearGradient>
  );
};

export default WelcomeScreen;


const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  safe: { 
    flex: 1 
  },

  topRow: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },

  skipText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '900',
    opacity: 0.92,
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 20,
  },

  stepTitle: {
    fontSize: 32,
    color: colors.white,
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  imageFrame: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.borderDark,
    marginVertical: 28,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.10)',
  },

  imageInner: {
    borderRadius: 20,
    backgroundColor: 'rgba(214,177,94,0.08)',
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepImage: {
    // width: 260,
    // height: 260,
    resizeMode: 'contain',
  },

  stepText: {
    fontSize: 18,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '700',
    opacity: 0.95,
    paddingHorizontal: 6,
  },

  progressWrap: {
    width: '100%',
    maxWidth: 360,
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  progressTrack: {
    width: '100%',
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.16)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(214,177,94,0.50)',
  },

  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.sky,
  },

  progressText: {
    marginTop: 10,
    color: colors.skySoft,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 1.2,
  },

  startButton: {
    marginHorizontal: 22,
    borderRadius: 18,
    backgroundColor: colors.sky,
    alignItems: 'center'
  },

  startButtonInner: {
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    borderBottomWidth: 4,
    borderBottomColor: colors.borderLight,
  },

  startButtonText: {
    color: '#1E1E1E',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.3,
  },

  arrowCircle: {
    // width: 32,
    // height: 32,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.18)',
  },

  arrowText: {
    color: '#1E1E1E',
    fontSize: 26,
    fontWeight: '900',
    marginTop: -2,
  },
});
