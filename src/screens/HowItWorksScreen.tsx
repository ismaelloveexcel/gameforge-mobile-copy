import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

const steps = [
  {
    icon: 'gift-outline',
    title: 'Pick the occasion',
    description: 'Choose the moment you want to celebrate.',
  },
  {
    icon: 'message-star-outline',
    title: 'Answer a few questions',
    description: 'We shape the story based on your answers.',
  },
  {
    icon: 'palette-outline',
    title: 'Choose a style',
    description: 'Select the look and feel that fits them best.',
  },
  {
    icon: 'play-circle-outline',
    title: 'Preview the gift',
    description: 'See what you’re about to send.',
  },
  {
    icon: 'share-variant',
    title: 'Send with confidence',
    description: 'Deliver a shareable link in minutes.',
  },
];

export default function HowItWorksScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>How it works</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          A guided path that makes gifting feel effortless.
        </Text>
      </View>

      {steps.map((step, index) => (
        <View key={index} style={[styles.card, { backgroundColor: theme.colors.card }]}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconBadge, { backgroundColor: theme.colors.primary + '20' }]}>
              <Icon name={step.icon} size={22} color={theme.colors.primary} />
            </View>
            <Text style={[styles.stepNumber, { color: theme.colors.primary }]}>Step {index + 1}</Text>
          </View>
          <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{step.title}</Text>
          <Text style={[styles.cardText, { color: theme.colors.text + '80' }]}>
            {step.description}
          </Text>
        </View>
      ))}

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.navigate('Occasion')}
        >
          <Text style={styles.primaryButtonText}>Start a gift</Text>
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
  subtitle: {
    fontSize: 14,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 18,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: {
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 20,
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
