// src/components/Header.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../utils/colors';
import AntDesign from '@expo/vector-icons/AntDesign';

const Header = ({ title = 'Daily Growth', back, navigation }) => {
  return (
    <View style={styles.container}>
      {back &&
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          style={{marginRight: 20}}
        >
          <AntDesign name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
      }
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
});

export default Header;