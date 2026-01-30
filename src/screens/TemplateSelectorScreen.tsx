import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { templateLibrary } from '../services/TemplateLibrary';
import { GameTemplate, RootStackParamList } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

export default function TemplateSelectorScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const templates = templateLibrary.getAllTemplates();
  const categories = ['all', 'puzzle', 'action', 'strategy', 'racing', 'educational', 'vr'];

  const filteredTemplates = selectedCategory === 'all'
    ? templates
    : templates.filter(t => t.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return theme.colors.success;
      case 'intermediate': return theme.colors.warning;
      case 'advanced': return theme.colors.error;
      default: return theme.colors.text;
    }
  };

  const getEngineIcon = (engine: string) => {
    switch (engine) {
      case 'pixi': return 'image-area';
      case 'babylon': return 'cube-outline';
      case 'aframe': return 'virtual-reality';
      default: return 'gamepad-variant';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Hero */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroCard}
      >
        <View style={styles.heroHeader}>
          <View style={styles.heroBadge}>
            <Icon name="diamond-stone" size={14} color="#fff" />
            <Text style={styles.heroBadgeText}>Curated formats</Text>
          </View>
          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => navigation.navigate('Occasion')}
          >
            <Icon name="sparkles" size={16} color="#fff" />
            <Text style={styles.heroButtonText}>Start a gift</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.heroTitle}>Choose your play style</Text>
        <Text style={styles.heroSubtitle}>
          Pick a format that feels right, then personalize the story and tone.
        </Text>
      </LinearGradient>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map(category => {
          const isSelected = selectedCategory === category;
          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                },
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  { color: isSelected ? '#fff' : theme.colors.text },
                ]}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Templates Grid */}
      <ScrollView style={styles.templatesContainer}>
        {filteredTemplates.map(template => (
          <TouchableOpacity
            key={template.id}
            style={[styles.templateCard, { backgroundColor: theme.colors.card }]}
            onPress={() => navigation.navigate('TemplatePreview', { templateId: template.id })}
          >
            <View style={styles.templateAccentRow}>
              <View style={[styles.templateAccent, { backgroundColor: theme.colors.primary + '20' }]}>
                <Icon name={getEngineIcon(template.engine)} size={18} color={theme.colors.primary} />
                <Text style={[styles.templateAccentText, { color: theme.colors.primary }]}>
                  {template.engine.toUpperCase()}
                </Text>
              </View>
              <View
                style={[
                  styles.difficultyBadge,
                  { backgroundColor: getDifficultyColor(template.difficulty) + '20' },
                ]}
              >
                <Text
                  style={[
                    styles.difficultyText,
                    { color: getDifficultyColor(template.difficulty) },
                  ]}
                >
                  {template.difficulty}
                </Text>
              </View>
            </View>
            <View style={styles.cardHeader}>
              <View style={styles.cardTitleRow}>
                <Text style={[styles.templateName, { color: theme.colors.text }]}>
                  {template.name}
                </Text>
              </View>
            </View>

            <Text style={[styles.templateDescription, { color: theme.colors.text + '80' }]}>
              {template.description}
            </Text>

            <View style={styles.featuresList}>
              {template.features.slice(0, 3).map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Icon name="check-circle" size={16} color={theme.colors.success} />
                  <Text style={[styles.featureText, { color: theme.colors.text }]}>
                    {feature}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.cardFooter}>
              <View style={styles.templateMeta}>
                <Icon name="sparkles" size={14} color={theme.colors.accent} />
                <Text style={[styles.templateMetaText, { color: theme.colors.text + '80' }]}>
                  {template.features.length} features included
                </Text>
              </View>
              <TouchableOpacity
                style={[styles.useButton, { backgroundColor: theme.colors.primary }]}
                onPress={() => navigation.navigate('Occasion')}
              >
                <Text style={styles.useButtonText}>Choose style</Text>
                <Icon name="arrow-right" size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroCard: {
    margin: 16,
    padding: 20,
    borderRadius: 20,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  heroBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  heroButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.9)',
  },
  categoryScroll: {
    maxHeight: 50,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  templatesContainer: {
    flex: 1,
    padding: 16,
  },
  templateCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  templateAccentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  templateAccent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  templateAccentText: {
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  templateName: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
  },
  templateDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  featuresList: {
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  featureText: {
    fontSize: 13,
    marginLeft: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  templateMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  templateMetaText: {
    fontSize: 12,
    marginLeft: 6,
  },
  useButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  useButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
});
