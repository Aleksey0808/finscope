
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import LoadingDots from "react-native-loading-dots";
import colors from '../utils/colors';
import LinearGradient from 'react-native-linear-gradient';

const PreviewScreen = ({ navigation }) => {

  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient colors={[colors.sky, colors.skyBg]} style={styles.container}>
      {/* <Text>Updates...</Text> */}
      <View style={styles.wrapper}>
        <Text style={{fontSize: 18, color: '#6B6F8A', marginBottom: 20}}>Loading your success...</Text>
        <LoadingDots 
          dots={3}
          colors={['#2B7FFF', '#2B7FFF', '#2B7FFF']}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 60,
  },
});

export default PreviewScreen;
