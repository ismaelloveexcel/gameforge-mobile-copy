import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const occasions = [
  { id: 'birthday', title: 'Birthday', icon: 'cake-variant' },
  { id: 'anniversary', title: 'Anniversary', icon: 'heart-multiple' },
  { id: 'thankyou', title: 'Thank You', icon: 'hand-heart' },
  { id: 'graduation', title: 'Graduation', icon: 'school' },
  { id: 'justbecause', title: 'Just Because', icon: 'sparkles' },
  { id: 'launch', title: 'Launch Moment', icon: 'rocket-launch' },
];

export default function OccasionSelectionScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.step, { color: theme.colors.primary }]}>Step 1 of 5</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>What’s the occasion?</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>Who is this gift for?</Text>
      </View>

      <View style={styles.grid}>
        {occasions.map((occasion) => {
          const isActive = selected === occasion.id;
          return (
            <TouchableOpacity
              key={occasion.id}
              style={[
                styles.card,
                { backgroundColor: theme.colors.card, borderColor: isActive ? theme.colors.primary : 'transparent' },
              ]}
              onPress={() => setSelected(occasion.id)}
            >
              <View style={[styles.iconBadge, { backgroundColor: theme.colors.primary + '15' }]}
              >
                <Icon name={occasion.icon} size={24} color={theme.colors.primary} />
              </View>
              <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{occasion.title}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={[styles.reassurance, { color: theme.colors.text + '70' }]}
        >You don’t need to be perfect — we’ll guide the rest.</Text>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: selected ? theme.colors.primary : theme.colors.border }]}
          onPress={() => navigation.navigate('Personalize')}
          disabled={!selected}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
          <Icon name="arrow-right" size={18} color="#fff" />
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
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 6,
  },
  step: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  card: {
    width: '48%',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  iconBadge: {
    width: 42,
    height: 42,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    paddingBottom: 32,
  },
  reassurance: {
    fontSize: 13,
    marginBottom: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '700',
    marginRight: 8,
  },
});
