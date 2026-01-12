import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from './Theme';
import Icon from 'react-native-vector-icons/Ionicons';

export const EmptyState: React.FC = () => {
  return (
    <View style={styles.container}>
      <Icon name="heart-outline" size={64} color={theme.colors.text.secondary} style={styles.icon} />
      <Text style={styles.text}>No favorites yet</Text>
      <Text style={styles.subtext}>Save quotes you love to see them here.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  icon: {
    marginBottom: theme.spacing.m,
    opacity: 0.5,
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.s,
  },
  subtext: {
    fontSize: 16,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});
