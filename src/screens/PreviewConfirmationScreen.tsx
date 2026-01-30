import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function PreviewConfirmationScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [confirmed, setConfirmed] = useState(false);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.step, { color: theme.colors.primary }]}>Step 4 of 5</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>Preview & confirm</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}
        >Here’s the gift you’re about to create.</Text>
      </View>

      <View style={[styles.summaryCard, { backgroundColor: theme.colors.card }]}>
        <Text style={[styles.summaryTitle, { color: theme.colors.text }]}>What you’ll get</Text>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text + '70' }]}>Play style</Text>
          <Text style={[styles.summaryValue, { color: theme.colors.text }]}>Cozy Story</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text + '70' }]}>Length</Text>
          <Text style={[styles.summaryValue, { color: theme.colors.text }]}>3–5 minutes</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text + '70' }]}>Tone</Text>
          <Text style={[styles.summaryValue, { color: theme.colors.text }]}>Warm & heartfelt</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.colors.text + '70' }]}>Delivery</Text>
          <Text style={[styles.summaryValue, { color: theme.colors.text }]}>Shareable link</Text>
        </View>
      </View>

      <View style={styles.confirmationBox}>
        <TouchableOpacity
          style={[styles.confirmRow, { borderColor: theme.colors.border }]}
          onPress={() => setConfirmed(!confirmed)}
        >
          <View style={[styles.checkbox, { backgroundColor: confirmed ? theme.colors.primary : 'transparent', borderColor: theme.colors.border }]}
          />
          <Text style={[styles.confirmText, { color: theme.colors.text }]}
          >I understand this game has been conceptualised based on my inputs and designed for fun and gifting.</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: confirmed ? theme.colors.primary : theme.colors.border }]}
          disabled={!confirmed}
          onPress={() => navigation.navigate('Delivery')}
        >
          <Text style={styles.primaryButtonText}>Confirm & continue</Text>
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
  summaryCard: {
    marginHorizontal: 16,
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 13,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  confirmationBox: {
    paddingHorizontal: 16,
  },
  confirmRow: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 10,
    marginTop: 2,
  },
  confirmText: {
    flex: 1,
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
