import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { colors, spacing, borderRadius, typography } from '../../theme/theme';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.dateText}>Monday 23</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon}>
            <Ionicons name="person-outline" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Main Mission Card */}
          <View style={styles.missionCard}>
            <View style={styles.missionHeader}>
              <Ionicons name="flash" size={16} color={colors.background} style={styles.missionIcon} />
              <Text style={styles.missionLabel}>MY MISSION</Text>
            </View>
            <Text style={styles.missionTitle}>to become a happier person</Text>

            <View style={styles.divider} />

            <View style={styles.statsRow}>
              <View>
                <Text style={styles.statLabel}>TODAY SCORE</Text>
                <Text style={styles.statValue}>78.9%</Text>
              </View>
              <View>
                <Text style={styles.statLabel}>LAST 30 DAYS</Text>
                <Text style={styles.statValue}>80.6%</Text>
              </View>
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity><Ionicons name="grid-outline" size={20} color={colors.background} /></TouchableOpacity>
              <TouchableOpacity><Ionicons name="compass-outline" size={20} color={colors.background} /></TouchableOpacity>
              <TouchableOpacity><Ionicons name="calendar-outline" size={20} color={colors.background} /></TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionTitle}>MORNING</Text>

          {/* Large Task Card */}
          <View style={styles.taskCardLarge}>
            <Text style={styles.taskTitle}>Work on a project 2h</Text>
            <Text style={styles.taskSubtitle}>Become financially independent</Text>
            <View style={styles.taskFooter}>
              <Text style={styles.taskMeta}>⚡ x1</Text>
              <Ionicons name="checkmark" size={20} color={colors.background} />
            </View>
          </View>

          {/* Grid of Tasks */}
          <View style={styles.taskGrid}>
            <View style={[styles.taskCardSmall, styles.taskCardDark]}>
              <Text style={[styles.taskTitle, {color: colors.text}]}>Read 3 pages</Text>
              <View style={styles.pillDark}>
                <Text style={styles.pillText}>Day Off</Text>
              </View>
            </View>

            <View style={[styles.taskCardSmall, styles.taskCardOrange]}>
              <Text style={[styles.taskTitle, {color: colors.background}]}>Stretch</Text>
              <Text style={[styles.taskSubtitle, {color: 'rgba(0,0,0,0.5)'}]}>Keep your body flexible</Text>
              <View style={[styles.taskFooter, {marginTop: 'auto'}]}>
                <Text style={styles.taskMeta}>⚡ x12</Text>
                <Ionicons name="checkmark" size={20} color={colors.background} />
              </View>
            </View>

            <View style={[styles.taskCardSmall, styles.taskCardOrange]}>
              <Text style={[styles.taskTitle, {color: colors.background}]}>Make a bed</Text>
              <Text style={[styles.taskSubtitle, {color: 'rgba(0,0,0,0.5)'}]}>Description</Text>
              <View style={[styles.taskFooter, {marginTop: 'auto'}]}>
                <Ionicons name="checkmark" size={20} color={colors.background} style={{marginLeft: 'auto'}} />
              </View>
            </View>

            <View style={[styles.taskCardSmall, styles.taskCardDark]}>
              <Text style={[styles.taskTitle, {color: colors.text}]}>Write journal</Text>
              <View style={styles.pillDark}>
                <Text style={styles.pillText}>Day Off</Text>
              </View>
            </View>
          </View>
        </ScrollView>

        {/* Floating Action Button for AI Chat */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('Chat')}
          activeOpacity={0.9}
        >
          <MaterialCommunityIcons name="robot-outline" size={32} color={colors.background} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.m,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.m,
  },
  dateText: {
    ...typography.h2,
    fontWeight: '500',
  },
  profileIcon: {
    padding: spacing.xs,
  },
  scrollContent: {
    paddingBottom: 100, // Space for FAB
  },
  missionCard: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.xl,
    padding: spacing.l,
    marginBottom: spacing.l,
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.s,
  },
  missionIcon: {
    marginRight: spacing.xs,
  },
  missionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.background,
    letterSpacing: 1,
  },
  missionTitle: {
    fontSize: 28,
    color: colors.background,
    marginBottom: spacing.m,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginBottom: spacing.m,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.l,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(0,0,0,0.5)',
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 32,
    fontWeight: '300',
    color: colors.background,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.m,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.textSecondary,
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: spacing.m,
  },
  taskCardLarge: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.l,
    padding: spacing.m,
    marginBottom: spacing.m,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.background,
    marginBottom: 4,
  },
  taskSubtitle: {
    fontSize: 14,
    color: 'rgba(0,0,0,0.5)',
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.m,
  },
  taskMeta: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.background,
  },
  taskGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  taskCardSmall: {
    width: (width - spacing.m * 2 - spacing.s) / 2,
    borderRadius: borderRadius.l,
    padding: spacing.m,
    marginBottom: spacing.m,
    minHeight: 120,
  },
  taskCardDark: {
    backgroundColor: colors.surface,
  },
  taskCardOrange: {
    backgroundColor: colors.primary,
  },
  pillDark: {
    backgroundColor: colors.surfaceLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: spacing.s,
  },
  pillText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.m,
    backgroundColor: colors.primary,
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default HomeScreen;
