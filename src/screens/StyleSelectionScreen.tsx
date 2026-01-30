import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const stylesChoices = [
  {
    id: 'cozy',
    title: 'Cozy Story',
    description: 'Warm colors and gentle pacing.',
    icon: 'weather-sunset',
  },
  {
    id: 'sparkle',
    title: 'Sparkle Quest',
    description: 'Bright, playful, and upbeat.',
    icon: 'star-four-points',
  },
  {
    id: 'dreamy',
    title: 'Dreamy Journey',
    description: 'Soft gradients and calm surprises.',
    icon: 'cloud-outline',
  },
];

export default function StyleSelectionScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.step, { color: theme.colors.primary }]}>Step 3 of 5</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>How should it feel?</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}
        >Choose one mood to set the tone.</Text>
      </View>

      {stylesChoices.map((choice) => {
        const isActive = selected === choice.id;
        return (
          <TouchableOpacity
            key={choice.id}
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.card,
                borderColor: isActive ? theme.colors.primary : 'transparent',
              },
            ]}
            onPress={() => setSelected(choice.id)}
          >
            <View style={[styles.iconBadge, { backgroundColor: theme.colors.primary + '15' }]}
            >
              <Icon name={choice.icon} size={22} color={theme.colors.primary} />
            </View>
            <View style={styles.cardContent}>
              <Text style={[styles.cardTitle, { color: theme.colors.text }]}
              >{choice.title}</Text>
              <Text style={[styles.cardText, { color: theme.colors.text + '80' }]}
              >{choice.description}</Text>
            </View>
          </TouchableOpacity>
        );
      })}

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: selected ? theme.colors.primary : theme.colors.border }]}
          onPress={() => navigation.navigate('Preview')}
          disabled={!selected}
        >
          <Text style={styles.primaryButtonText}>Preview</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 32,
  },
  step: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardText: {
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    padding: 20,
    paddingBottom: 32,
  },
  primaryButton: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
