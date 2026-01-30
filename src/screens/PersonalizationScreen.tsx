import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

const prompts = [
  'Sweet & heartfelt',
  'Playful & funny',
  'Bright & celebratory',
  'Cozy & nostalgic',
];

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function PersonalizationScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.step, { color: theme.colors.primary }]}>Step 2 of 5</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>What feeling should it bring?</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}
        >You don’t need to be precise — we’ll take care of the rest.</Text>
      </View>

      <View style={styles.chipRow}>
        {prompts.map((prompt) => {
          const isActive = selected === prompt;
          return (
            <TouchableOpacity
              key={prompt}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive ? theme.colors.primary : theme.colors.card,
                  borderColor: isActive ? theme.colors.primary : 'transparent',
                },
              ]}
              onPress={() => setSelected(prompt)}
            >
              <Text style={[styles.chipText, { color: isActive ? '#fff' : theme.colors.text }]}
              >{prompt}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: selected ? theme.colors.primary : theme.colors.border }]}
          onPress={() => navigation.navigate('Style')}
          disabled={!selected}
        >
          <Text style={styles.primaryButtonText}>Next</Text>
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
    lineHeight: 20,
  },
  chipRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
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
