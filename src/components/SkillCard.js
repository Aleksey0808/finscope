// src/components/SkillCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import colors from '../utils/colors';

const SkillCard = ({ skill, isSelected, onPress }) => {
  return (
    <TouchableOpacity 
      style={[
        styles.card,
        isSelected && styles.selected
      ]}
      onPress={() => onPress(skill.id)}
    >
      {/* <Text style={styles.icon}>{skill.icon}</Text> */}
      <Image style={{height: 40, width: 40}} source={skill.icon} />
      <Text style={[styles.title, isSelected && styles.selectedTitle]}>{skill.title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardAlt,
    borderRadius: 16,
    padding: 20,
    margin: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    minWidth: 140,
  },
  selected: {
    borderColor: colors.sky,
    backgroundColor: colors.sky,
  },
  icon: {
    fontSize: 40,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
    color: colors.text,
    textAlign: 'center',
  },
  selectedTitle: {
    fontWeight: 900,
    color: colors.white,
  }
});

export default SkillCard;