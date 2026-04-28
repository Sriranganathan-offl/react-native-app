import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  Dimensions,
  FlatList,
  Platform,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInUp, FadeInRight } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const MOCK_CALLS = [
  { id: '1', user1: 'Alex', user2: 'Sam', category: 'Gaming', duration: '05:22', time: '2 mins ago', status: 'Recorded' },
  { id: '2', user1: 'Sarah', user2: 'Mike', category: 'Tech', duration: '12:45', time: '15 mins ago', status: 'Recorded' },
  { id: '3', user1: 'Jordan', user2: 'Casey', category: 'General', duration: '02:10', time: '1 hour ago', status: 'Flagged' },
  { id: '4', user1: 'Emma', user2: 'Chris', category: 'Love', duration: '25:30', time: '3 hours ago', status: 'Recorded' },
  { id: '5', user1: 'Taylor', user2: 'Morgan', category: 'Music', duration: '08:15', time: 'Yesterday', status: 'Recorded' },
];

const MOCK_USERS = [
  { id: '1', name: 'Alex Rivera', email: 'alex@example.com', status: 'Active', joins: '2 days ago' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', status: 'Active', joins: '5 days ago' },
  { id: '3', name: 'Mike Ross', email: 'mike@example.com', status: 'Banned', joins: '1 week ago' },
  { id: '4', name: 'Emma Watson', email: 'emma@example.com', status: 'Active', joins: '2 weeks ago' },
];

export default function AdminPanel() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('Overview');

  const renderCallItem = ({ item, index }: any) => (
    <Animated.View entering={FadeInUp.delay(index * 100).springify()}>
      <View style={styles.callCardContainer}>
        <LinearGradient
          colors={['rgba(30, 41, 59, 0.9)', 'rgba(15, 23, 42, 0.9)']}
          style={styles.callCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.callHeader}>
            <View style={styles.participants}>
              <View style={styles.avatarMini}>
                <LinearGradient colors={['#3b82f6', '#8b5cf6']} style={styles.avatarGradient}>
                  <Text style={styles.avatarText}>{item.user1[0]}</Text>
                </LinearGradient>
              </View>
              <View style={styles.avatarConnection}>
                <View style={styles.connectionLine} />
                <Ionicons name="mic" size={12} color="#64748b" style={styles.connectionIcon} />
                <View style={styles.connectionLine} />
              </View>
              <View style={styles.avatarMini}>
                <LinearGradient colors={['#ec4899', '#f43f5e']} style={styles.avatarGradient}>
                  <Text style={styles.avatarText}>{item.user2[0]}</Text>
                </LinearGradient>
              </View>
            </View>
            <View style={[styles.statusBadge, item.status === 'Flagged' ? styles.flaggedBadge : styles.recordedBadge]}>
              <View style={[styles.statusDot, item.status === 'Flagged' ? styles.flaggedDot : styles.recordedDot]} />
              <Text style={[styles.statusText, item.status === 'Flagged' && styles.flaggedText]}>{item.status}</Text>
            </View>
          </View>

          <View style={styles.callDetails}>
            <View>
              <Text style={styles.participantNames}>{item.user1} & {item.user2}</Text>
              <Text style={styles.callMeta}>{item.category} • {item.time}</Text>
            </View>
            <View style={styles.durationBadge}>
              <Ionicons name="time-outline" size={14} color="#e2e8f0" />
              <Text style={styles.durationText}>{item.duration}</Text>
            </View>
          </View>

          <View style={styles.playerSection}>
            <TouchableOpacity style={styles.playButton}>
              <LinearGradient colors={['#38bdf8', '#3b82f6']} style={styles.playGradient}>
                <Ionicons name="play" size={18} color="#fff" style={{ marginLeft: 3 }} />
              </LinearGradient>
            </TouchableOpacity>
            <View style={styles.waveformSimulation}>
              {[...Array(25)].map((_, i) => (
                <View 
                  key={i} 
                  style={[
                    styles.waveBar, 
                    { 
                      height: Math.random() * 24 + 4, 
                      opacity: Math.random() * 0.6 + 0.4,
                      backgroundColor: item.status === 'Flagged' ? '#f43f5e' : '#38bdf8'
                    }
                  ]} 
                />
              ))}
            </View>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="download-outline" size={20} color="#94a3b8" />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </Animated.View>
  );

  const renderUserItem = ({ item, index }: any) => (
    <Animated.View entering={FadeInUp.delay(index * 100).springify()} style={styles.userCard}>
      <View style={styles.userInfo}>
        <View style={styles.avatarMini}>
          <LinearGradient colors={['#94a3b8', '#64748b']} style={styles.avatarGradient}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </LinearGradient>
        </View>
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.userNameText}>{item.name}</Text>
          <Text style={styles.userEmailText}>{item.email}</Text>
        </View>
      </View>
      <View style={styles.userActions}>
        <View style={[styles.statusBadge, item.status === 'Banned' ? styles.flaggedBadge : styles.recordedBadge]}>
          <Text style={[styles.statusText, item.status === 'Banned' && styles.flaggedText]}>{item.status}</Text>
        </View>
        <TouchableOpacity style={styles.iconButtonSmall}>
          <Ionicons name="ellipsis-vertical" size={16} color="#94a3b8" />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
            <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.statsRow}>
              <LinearGradient
                colors={['rgba(56, 189, 248, 0.15)', 'rgba(59, 130, 246, 0.05)']}
                style={styles.statCard}
              >
                <View style={styles.statIconContainer}>
                  <Ionicons name="call-outline" size={20} color="#38bdf8" />
                </View>
                <Text style={styles.statValue}>1,284</Text>
                <Text style={styles.statLabel}>Total Calls</Text>
                <View style={styles.statTrend}><Ionicons name="trending-up" size={14} color="#10b981" /><Text style={styles.statChange}>+12%</Text></View>
              </LinearGradient>

              <LinearGradient
                colors={['rgba(167, 139, 250, 0.15)', 'rgba(139, 92, 246, 0.05)']}
                style={styles.statCard}
              >
                <View style={[styles.statIconContainer, { backgroundColor: 'rgba(167, 139, 250, 0.2)' }]}>
                  <Ionicons name="server-outline" size={20} color="#a78bfa" />
                </View>
                <Text style={styles.statValue}>42 GB</Text>
                <Text style={styles.statLabel}>Storage</Text>
                <View style={styles.statTrend}><Ionicons name="warning-outline" size={14} color="#f59e0b" /><Text style={[styles.statChange, { color: '#f59e0b' }]}>85%</Text></View>
              </LinearGradient>
            </Animated.View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>System Status</Text>
            </View>
            <View style={styles.statusBox}>
              <View style={styles.statusLine}>
                <Text style={styles.statusLabelText}>Server Latency</Text>
                <Text style={styles.statusValueText}>24ms</Text>
              </View>
              <View style={styles.statusLine}>
                <Text style={styles.statusLabelText}>Active Users</Text>
                <Text style={styles.statusValueText}>156</Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
            </View>
            <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
              {MOCK_CALLS.slice(0, 3).map((item, index) => renderCallItem({ item, index }))}
            </View>
          </ScrollView>
        );
      case 'Recordings':
        return (
          <FlatList
            data={MOCK_CALLS}
            renderItem={renderCallItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        );
      case 'Users':
        return (
          <FlatList
            data={MOCK_USERS}
            renderItem={renderUserItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        );
      case 'Reports':
        return (
          <FlatList
            data={MOCK_CALLS.filter(c => c.status === 'Flagged')}
            renderItem={renderCallItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        );
      case 'Settings':
        return (
          <ScrollView style={styles.listContent}>
            <View style={styles.settingsGroup}>
              <Text style={styles.settingsGroupTitle}>General Settings</Text>
              <TouchableOpacity style={styles.settingsItem}>
                <Ionicons name="notifications-outline" size={20} color="#94a3b8" />
                <Text style={styles.settingsItemText}>Notification Alerts</Text>
                <Ionicons name="chevron-forward" size={16} color="#475569" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.settingsItem}>
                <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />
                <Text style={styles.settingsItemText}>Security Protocols</Text>
                <Ionicons name="chevron-forward" size={16} color="#475569" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.settingsItem}>
                <Ionicons name="cloud-outline" size={20} color="#94a3b8" />
                <Text style={styles.settingsItemText}>Cloud Storage Config</Text>
                <Ionicons name="chevron-forward" size={16} color="#475569" />
              </TouchableOpacity>
            </View>
          </ScrollView>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.topNav}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#f8fafc" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.navTitle}>Admin Console</Text>
            <Text style={styles.navSubtitle}>{activeTab} Management</Text>
          </View>
          <TouchableOpacity style={styles.iconButton}>
            <View style={styles.notificationBadge} />
            <Ionicons name="notifications-outline" size={24} color="#f8fafc" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.tabBar}
          contentContainerStyle={styles.tabBarContent}
        >
          {['Overview', 'Recordings', 'Users', 'Reports', 'Settings'].map((tab, index) => (
            <Animated.View key={tab} entering={FadeInRight.delay(index * 100).springify()}>
              <TouchableOpacity 
                onPress={() => setActiveTab(tab)}
                style={styles.tabContainer}
              >
                {activeTab === tab ? (
                  <LinearGradient
                    colors={['#3b82f6', '#2563eb']}
                    style={styles.tabActive}
                  >
                    <Text style={styles.activeTabText}>{tab}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.tabInactive}>
                    <Text style={styles.tabText}>{tab}</Text>
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', // Darker slate for premium feel
  },
  header: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  navTitle: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  navSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 2,
    fontWeight: '500',
  },
  notificationBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ef4444',
    zIndex: 1,
    borderWidth: 1,
    borderColor: '#0f172a',
  },
  tabBar: {
    flexGrow: 0,
  },
  tabBarContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 10,
    gap: 10,
  },
  tabContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  tabActive: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  tabInactive: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  tabText: {
    color: '#94a3b8',
    fontWeight: '600',
    fontSize: 14,
  },
  activeTabText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  statsRow: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(56, 189, 248, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    color: '#f8fafc',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 12,
  },
  statTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  statChange: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
  },
  seeAllText: {
    color: '#38bdf8',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  callCardContainer: {
    marginBottom: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  callCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  callHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarMini: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
  },
  avatarGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  avatarConnection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  connectionLine: {
    width: 12,
    height: 1,
    backgroundColor: '#334155',
  },
  connectionIcon: {
    marginHorizontal: 4,
    backgroundColor: '#1e293b',
    padding: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  recordedBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  flaggedBadge: {
    backgroundColor: 'rgba(244, 63, 94, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.2)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  recordedDot: {
    backgroundColor: '#10b981',
  },
  flaggedDot: {
    backgroundColor: '#f43f5e',
  },
  statusText: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  flaggedText: {
    color: '#f43f5e',
  },
  callDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    padding: 12,
    borderRadius: 16,
  },
  participantNames: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  callMeta: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  durationText: {
    color: '#f8fafc',
    fontSize: 13,
    fontWeight: '600',
  },
  playerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
  },
  playGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveformSimulation: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    height: 40,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderRadius: 12,
    paddingHorizontal: 10,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  userCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userNameText: {
    color: '#f8fafc',
    fontSize: 16,
    fontWeight: '600',
  },
  userEmailText: {
    color: '#64748b',
    fontSize: 13,
  },
  userActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButtonSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBox: {
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  statusLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  statusLabelText: {
    color: '#94a3b8',
    fontSize: 14,
  },
  statusValueText: {
    color: '#10b981',
    fontSize: 14,
    fontWeight: '700',
  },
  settingsGroup: {
    marginBottom: 30,
  },
  settingsGroupTitle: {
    color: '#38bdf8',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 15,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    padding: 18,
    borderRadius: 16,
    marginBottom: 10,
    gap: 15,
  },
  settingsItemText: {
    flex: 1,
    color: '#f8fafc',
    fontSize: 15,
    fontWeight: '500',
  },
});
