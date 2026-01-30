import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types';

type NavigationProp = StackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();

  const quickActions = [
    {
      icon: 'plus-circle',
      title: 'Start a gift',
      color: theme.colors.primary,
      onPress: () => navigation.navigate('Occasion'),
    },
    {
      icon: 'heart-outline',
      title: 'Personalize',
      color: theme.colors.secondary,
      onPress: () => navigation.navigate('Personalize'),
    },
    {
      icon: 'play-circle-outline',
      title: 'Preview',
      color: theme.colors.accent,
      onPress: () => navigation.navigate('Preview'),
    },
  ];

  const discoveryCards = [
    {
      icon: 'timeline-text-outline',
      title: 'How it works',
      description: 'A clear, guided flow from start to delivery.',
      onPress: () => navigation.navigate('HowItWorks'),
    },
    {
      icon: 'star-four-points',
      title: 'Occasions',
      description: 'Find the moment you want to celebrate.',
      onPress: () => navigation.navigate('Occasion'),
    },
    {
      icon: 'palette-outline',
      title: 'Style & play',
      description: 'Choose a mood that feels just right.',
      onPress: () => navigation.navigate('Style'),
    },
  ];

  const moments = [
    {
      title: 'Birthday Surprise',
      subtitle: 'A playful quest with custom art.',
      colors: [theme.colors.primary, theme.colors.secondary],
    },
    {
      title: 'Anniversary Quest',
      subtitle: 'A story-driven journey to share.',
      colors: [theme.colors.secondary, theme.colors.accent],
    },
    {
      title: 'Launch Moment',
      subtitle: 'Turn a release into a mini game.',
      colors: [theme.colors.accent, theme.colors.primary],
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Hero */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.heroCard}
      >
        <View style={styles.heroHeader}>
          <View style={styles.heroBadge}>
            <Icon name="sparkles" size={16} color="#fff" />
            <Text style={styles.heroBadgeText}>New experience portal</Text>
          </View>
          <Icon name="rocket-launch" size={36} color="#fff" />
        </View>
        <Text style={styles.heroTitle}>GameForge Gifts</Text>
        <Text style={styles.heroSubtitle}>
          Create a playable gift made just for them. A small game. A big moment.
        </Text>
        <View style={styles.heroActions}>
          <TouchableOpacity
            style={styles.primaryCta}
            onPress={() => navigation.navigate('Occasion')}
          >
            <Text style={styles.primaryCtaText}>Create a Game</Text>
            <Icon name="arrow-right" size={18} color="#111827" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryCta}
            onPress={() => navigation.navigate('HowItWorks')}
          >
            <Icon name="play-circle-outline" size={18} color="#fff" />
            <Text style={styles.secondaryCtaText}>See how it works</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Spotlight */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Spotlight
        </Text>
        <LinearGradient
          colors={[theme.colors.primary + 'E6', theme.colors.accent + 'E6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.spotlightCard}
        >
          <View style={styles.spotlightHeader}>
            <Text style={styles.spotlightTitle}>Signature Experience</Text>
            <View style={styles.spotlightBadge}>
              <Icon name="sparkles" size={14} color="#fff" />
              <Text style={styles.spotlightBadgeText}>Featured</Text>
            </View>
          </View>
          <Text style={styles.spotlightText}>
            A heartfelt gift with a playful twist, ready to share in minutes.
          </Text>
          <View style={styles.spotlightFooter}>
            <View style={styles.spotlightMetric}>
              <Text style={styles.spotlightMetricValue}>15</Text>
              <Text style={styles.spotlightMetricLabel}>Formats</Text>
            </View>
            <View style={styles.spotlightMetric}>
              <Text style={styles.spotlightMetricValue}>8</Text>
              <Text style={styles.spotlightMetricLabel}>Occasions</Text>
            </View>
            <View style={styles.spotlightMetric}>
              <Text style={styles.spotlightMetricValue}>6</Text>
              <Text style={styles.spotlightMetricLabel}>Gift styles</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Explore */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Your path
        </Text>
        {discoveryCards.map((card, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.discoveryCard, { backgroundColor: theme.colors.card }]}
            onPress={card.onPress}
          >
            <View style={[styles.discoveryIcon, { backgroundColor: theme.colors.primary + '15' }]}>
              <Icon name={card.icon} size={22} color={theme.colors.primary} />
            </View>
            <View style={styles.discoveryContent}>
              <Text style={[styles.discoveryTitle, { color: theme.colors.text }]}>
                {card.title}
              </Text>
              <Text style={[styles.discoveryText, { color: theme.colors.text + '80' }]}>
                {card.description}
              </Text>
            </View>
            <Icon name="chevron-right" size={22} color={theme.colors.text + '40'} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Moments */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Signature moments
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.momentsRow}
        >
          {moments.map((moment, index) => (
            <LinearGradient
              key={index}
              colors={moment.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.momentCard}
            >
              <Text style={styles.momentTitle}>{moment.title}</Text>
              <Text style={styles.momentSubtitle}>{moment.subtitle}</Text>
              <View style={styles.momentTag}>
                <Icon name="star-four-points" size={12} color="#fff" />
                <Text style={styles.momentTagText}>Ready to share</Text>
              </View>
            </LinearGradient>
          ))}
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Ready to begin
        </Text>
        <View style={styles.quickActions}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.quickAction, { backgroundColor: theme.colors.card }]}
              onPress={action.onPress}
            >
              <Icon name={action.icon} size={32} color={action.color} />
              <Text style={[styles.quickActionText, { color: theme.colors.text }]}>
                {action.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
  },
  heroCard: {
    margin: 16,
    padding: 24,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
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
  heroTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.9)',
  },
  heroActions: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    marginBottom: 12,
  },
  primaryCtaText: {
    color: '#111827',
    fontWeight: '700',
    marginRight: 8,
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  secondaryCtaText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    flex: 1,
    margin: 4,
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  quickActionText: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
  },
  discoveryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  discoveryIcon: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  discoveryContent: {
    flex: 1,
  },
  discoveryTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  discoveryText: {
    fontSize: 13,
    lineHeight: 18,
  },
  spotlightCard: {
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  spotlightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  spotlightTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  spotlightBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  spotlightBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  spotlightText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  spotlightFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  spotlightMetric: {
    alignItems: 'center',
  },
  spotlightMetricValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  spotlightMetricLabel: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
    marginTop: 2,
  },
  momentsRow: {
    paddingRight: 16,
  },
  momentCard: {
    width: 220,
    padding: 16,
    borderRadius: 20,
    marginRight: 12,
  },
  momentTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  momentSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 12,
  },
  momentTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
  },
  momentTagText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 6,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    margin: 4,
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
});
