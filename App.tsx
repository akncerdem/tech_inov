import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  StatusBar,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// --- MOCK DATA ---
const MOCK_MALLS = [
  {
    id: '1',
    name: 'Zorlu Center',
    location: 'Beşiktaş, İstanbul',
    status: 'Müsait',
    capacity: 2500,
    availableSpots: 840,
    occupiedSpots: 1660,
  },
  {
    id: '2',
    name: 'İstinyePark',
    location: 'Sarıyer, İstanbul',
    status: 'Müsait',
    capacity: 3200,
    availableSpots: 1100,
    occupiedSpots: 2100,
  },
  {
    id: '3',
    name: 'Mall of İstanbul',
    location: 'Başakşehir, İstanbul',
    status: 'Dolu',
    capacity: 4000,
    availableSpots: 15,
    occupiedSpots: 3985,
  },
  {
    id: '4',
    name: 'Emaar Square Mall',
    location: 'Üsküdar, İstanbul',
    status: 'Yoğun',
    capacity: 2200,
    availableSpots: 180,
    occupiedSpots: 2020,
  },
  {
    id: '5',
    name: 'Kanyon AVM',
    location: 'Levent, İstanbul',
    status: 'Yoğun',
    capacity: 1500,
    availableSpots: 95,
    occupiedSpots: 1405,
  }
];

const MOCK_PROFILE = {
  name: 'Erdem Yılmaz',
  email: 'erdem.yilmaz@example.com',
  phone: '+90 555 123 4567',
  plate: '34 ER 2026',
  points: 1450,
  memberSince: '2024',
};

// --- UI COMPONENTS ---
const Badge = ({ text, type }: { text: string, type: 'success' | 'warning' | 'danger' | 'info' }) => {
  const getColors = () => {
    switch(type) {
      case 'success': return { bg: '#dcfce7', text: '#16a34a' };
      case 'warning': return { bg: '#fef9c3', text: '#ca8a04' };
      case 'danger': return { bg: '#fee2e2', text: '#dc2626' };
      case 'info': return { bg: '#dbeafe', text: '#2563eb' };
      default: return { bg: '#f3f4f6', text: '#4b5563' };
    }
  };
  const colors = getColors();

  return (
    <View style={[styles.badgeContainer, { backgroundColor: colors.bg }]}>
      <Text style={[styles.badgeText, { color: colors.text }]}>{text}</Text>
    </View>
  );
};

// --- SCREENS ---
const DashboardScreen = ({ 
  onNavigateToDetail, 
  favorites,
  onToggleFavorite
}: { 
  onNavigateToDetail: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}) => {
  const totalCapacity = MOCK_MALLS.reduce((acc, mall) => acc + mall.capacity, 0);
  const totalAvailable = MOCK_MALLS.reduce((acc, mall) => acc + mall.availableSpots, 0);
  const recommendedMalls = MOCK_MALLS.filter(mall => mall.status === 'Müsait' || mall.status === 'Yoğun');
  const favoriteMallsList = MOCK_MALLS.filter(mall => favorites.includes(mall.id));

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <View style={styles.logoContainer}>
            <Image 
              source={require('./logo_photo/logo.png')} 
              style={styles.logoImage} 
              resizeMode="contain" 
            />
          </View>
          <Text style={styles.greetingText}>Merhaba, {MOCK_PROFILE.name.split(' ')[0]}</Text>
        </View>
        <TouchableOpacity style={styles.profileAvatar}>
          <Ionicons name="person-outline" size={24} color="#1f2937" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#16a34a' }]}>{totalAvailable}</Text>
          <Text style={styles.statLabel}>Şehirdeki Boş Yer</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{MOCK_MALLS.length}</Text>
          <Text style={styles.statLabel}>Aktif AVM Sayısı</Text>
        </View>
      </View>

      {/* Recommended Malls - Horizontal */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Size Yakın AVM'ler</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
        {recommendedMalls.map(mall => {
          const isFavorite = favorites.includes(mall.id);
          return (
            <TouchableOpacity 
              key={mall.id} 
              style={styles.mallCardHorizontal}
              onPress={() => onNavigateToDetail(mall.id)}
            >
              <View style={styles.mallCardHeader}>
                <Text style={styles.mallCardTitle}>{mall.name}</Text>
                <TouchableOpacity onPress={() => onToggleFavorite(mall.id)} style={{ padding: 4, marginRight: 8 }}>
                  <Ionicons name={isFavorite ? "star" : "star-outline"} size={22} color={isFavorite ? "#fbbf24" : "#9ca3af"} />
                </TouchableOpacity>
                <Badge 
                  text={mall.status} 
                  type={mall.status === 'Müsait' ? 'success' : mall.status === 'Yoğun' ? 'warning' : 'danger'} 
                />
              </View>
              <Text style={styles.mallCardLocation}>
                <Ionicons name="location-outline" size={14} color="#6b7280" /> {mall.location}
              </Text>
              <Text style={styles.mallCardSpots}>
                Boş Yer: <Text style={{ fontWeight: '700', color: '#16a34a' }}>{mall.availableSpots}</Text> / {mall.capacity}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </ScrollView>
  );
};

const FavoritesScreen = ({ 
  onNavigateToDetail,
  favorites,
  onToggleFavorite
}: { 
  onNavigateToDetail: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}) => {
  const favoriteMallsList = MOCK_MALLS.filter(mall => favorites.includes(mall.id));

  return (
    <View style={styles.screen}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Favori AVM'lerim</Text>
      </View>
      {favoriteMallsList.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Ionicons name="star-outline" size={60} color="#d1d5db" />
          <Text style={{ marginTop: 15, fontSize: 16, color: '#6b7280', textAlign: 'center' }}>
            Henüz favori AVM'niz bulunmuyor. AVM'ler kısmından dilediğiniz AVM'yi favorilere ekleyebilirsiniz.
          </Text>
        </View>
      ) : (
        <FlatList
          data={favoriteMallsList}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 20 }}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.mallCardVertical}
              onPress={() => onNavigateToDetail(item.id)}
            >
              <View style={styles.mallCardHeader}>
                <Text style={styles.mallCardTitle}>{item.name}</Text>
                <TouchableOpacity onPress={() => onToggleFavorite(item.id)} style={{ padding: 4, marginRight: 8 }}>
                  <Ionicons name="star" size={22} color="#fbbf24" />
                </TouchableOpacity>
                <Badge 
                  text={item.status} 
                  type={item.status === 'Müsait' ? 'success' : item.status === 'Yoğun' ? 'warning' : 'danger'} 
                />
              </View>
              <Text style={styles.mallCardLocation}>
                <Ionicons name="location-outline" size={14} color="#6b7280" /> {item.location}
              </Text>
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${(item.occupiedSpots / item.capacity) * 100}%`, backgroundColor: item.status === 'Dolu' ? '#dc2626' : '#2563eb' }]} />
              </View>
              <Text style={styles.progressText}>{item.availableSpots} boş yer kaldı</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

const MallsScreen = ({ 
  onNavigateToDetail,
  favorites,
  onToggleFavorite
}: { 
  onNavigateToDetail: (id: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}) => {
  return (
    <View style={styles.screen}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>AVM Otoparkları</Text>
      </View>
      <FlatList
        data={MOCK_MALLS}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => {
          const isFavorite = favorites.includes(item.id);
          return (
            <TouchableOpacity 
              style={styles.mallCardVertical}
              onPress={() => onNavigateToDetail(item.id)}
            >
              <View style={styles.mallCardHeader}>
                <Text style={styles.mallCardTitle}>{item.name}</Text>
                <TouchableOpacity onPress={() => onToggleFavorite(item.id)} style={{ padding: 4, marginRight: 8 }}>
                  <Ionicons name={isFavorite ? "star" : "star-outline"} size={22} color={isFavorite ? "#fbbf24" : "#9ca3af"} />
                </TouchableOpacity>
                <Badge 
                  text={item.status} 
                  type={item.status === 'Müsait' ? 'success' : item.status === 'Yoğun' ? 'warning' : 'danger'} 
                />
              </View>
              <Text style={styles.mallCardLocation}>
                <Ionicons name="location-outline" size={14} color="#6b7280" /> {item.location}
              </Text>
              <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: `${(item.occupiedSpots / item.capacity) * 100}%`, backgroundColor: item.status === 'Dolu' ? '#dc2626' : '#2563eb' }]} />
              </View>
              <Text style={styles.progressText}>{item.availableSpots} boş yer kaldı</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const MallDetailScreen = ({ 
  mallId, 
  onBack,
  onNavigateToDirections
}: { 
  mallId: string;
  onBack: () => void;
  onNavigateToDirections: (id: string) => void;
}) => {
  const mall = MOCK_MALLS.find(m => m.id === mallId);

  if (!mall) return null;

  return (
    <View style={styles.screen}>
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.detailTitle}>{mall.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Mall Overview Card */}
        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <Text style={styles.overviewMallName}>{mall.name}</Text>
            <Badge 
                text={mall.status} 
                type={mall.status === 'Müsait' ? 'success' : mall.status === 'Yoğun' ? 'warning' : 'danger'} 
            />
          </View>
          <Text style={styles.overviewLocation}>
            <Ionicons name="location" size={16} color="#6b7280" /> {mall.location}
          </Text>
        </View>

        {/* Big Counter */}
        <View style={styles.counterContainer}>
          <View style={styles.counterCircle}>
            <Text style={styles.counterNumber}>{mall.availableSpots}</Text>
            <Text style={styles.counterLabel}>Boş Yer</Text>
          </View>
        </View>

        {/* Detailed Stats Card */}
        <Text style={styles.sectionTitle}>Otopark Durumu</Text>
        <View style={styles.statsCardGrid}>
          <View style={styles.statsDataRow}>
            <View style={styles.statDotContainer}>
              <View style={[styles.statDot, { backgroundColor: '#10b981' }]} />
              <Text style={styles.statName}>Müsait Alan</Text>
            </View>
            <Text style={styles.statValueGrid}>{mall.availableSpots}</Text>
          </View>
          <View style={[styles.statsDataRow, styles.statsDataRowBorder]}>
            <View style={styles.statDotContainer}>
              <View style={[styles.statDot, { backgroundColor: '#ef4444' }]} />
              <Text style={styles.statName}>Dolu Alan</Text>
            </View>
            <Text style={styles.statValueGrid}>{mall.occupiedSpots}</Text>
          </View>
          <View style={[styles.statsDataRow, styles.statsDataRowBorder]}>
            <View style={styles.statDotContainer}>
              <View style={[styles.statDot, { backgroundColor: '#f3f4f6' }]} />
              <Text style={styles.statName}>Toplam Kapasite</Text>
            </View>
            <Text style={styles.statValueGrid}>{mall.capacity}</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionContainer}>
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => onNavigateToDirections(mall.id)}
            >
              <Text style={styles.primaryButtonText}>Yol Tarifi Al</Text>
            </TouchableOpacity>
        </View>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const DirectionsScreen = ({ mallId, onBack }: { mallId: string, onBack: () => void }) => {
  const mall = MOCK_MALLS.find(m => m.id === mallId);

  return (
    <View style={styles.screen}>
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text style={styles.detailTitle}>{mall?.name} - Kat Planı</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.floorPlanContainer}>
          {/* Mock Floor Plan Placeholder */}
          <View style={styles.mockFloorPlan}>
             <View style={styles.mockRoad}>
               <View style={styles.mockCar} />
             </View>
             
             {/* Parking slots */}
             <View style={styles.parkingRow}>
               <View style={[styles.parkingSlot, styles.occupiedSlot]} />
               <View style={[styles.parkingSlot, styles.occupiedSlot]} />
               <View style={[styles.parkingSlot, styles.emptySlot]}>
                  <Ionicons name="location" size={24} color="#10B981" />
                  <Text style={styles.spotText}>A-14</Text>
               </View>
               <View style={[styles.parkingSlot, styles.occupiedSlot]} />
             </View>

             <View style={styles.routeLine} />
          </View>
        </View>

        <View style={styles.directionInfoCard}>
          <Ionicons name="navigate-circle" size={40} color="#1E3A8A" />
          <View style={{ marginLeft: 15, flex: 1 }}>
            <Text style={styles.directionGuideText}>A-14 Numaralı boş yere yönlendiriliyorsunuz.</Text>
            <Text style={styles.directionDestText}>Tahmini 2 dk (150m)</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Profilim</Text>
      </View>

      <View style={styles.profileHeader}>
        <View style={styles.profileAvatarLarge}>
          <Ionicons name="person" size={40} color="#6b7280" />
        </View>
        <Text style={styles.profileName}>{MOCK_PROFILE.name}</Text>
        <Text style={styles.profileEmail}>{MOCK_PROFILE.email}</Text>
      </View>

      <View style={styles.profileStatsRow}>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatVal}>{MOCK_PROFILE.points}</Text>
          <Text style={styles.profileStatLabel}>Puan</Text>
        </View>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatVal}>Pro</Text>
          <Text style={styles.profileStatLabel}>Üyelik</Text>
        </View>
      </View>

      <View style={styles.profileSection}>
        <Text style={styles.profileSectionTitle}>Hesap Bilgileri</Text>
        <View style={styles.profileItem}>
          <Ionicons name="call-outline" size={20} color="#4b5563" />
          <Text style={styles.profileItemText}>{MOCK_PROFILE.phone}</Text>
        </View>
        <View style={styles.profileItem}>
          <Ionicons name="car-outline" size={20} color="#4b5563" />
          <Text style={styles.profileItemText}>Kayıtlı Plaka: {MOCK_PROFILE.plate}</Text>
        </View>
      </View>

      <View style={styles.profileSection}>
        <Text style={styles.profileSectionTitle}>Ayarlar</Text>
        <TouchableOpacity style={styles.profileItemAction}>
          <Text style={styles.profileItemText}>Bildirim Ayarları</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.profileItemAction}>
          <Text style={styles.profileItemText}>Geçmiş Park İşlemleri</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.profileItemAction}>
          <Text style={styles.profileItemText}>Ödeme Yöntemleri</Text>
          <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'favorites' | 'malls' | 'profile'>('dashboard');
  const [selectedMallId, setSelectedMallId] = useState<string | null>(null);
  const [directionMallId, setDirectionMallId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(['1', '5']); // Mock initial favorites

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const renderContent = () => {
    if (directionMallId) {
      return (
        <DirectionsScreen 
          mallId={directionMallId} 
          onBack={() => setDirectionMallId(null)} 
        />
      );
    }

    if (selectedMallId) {
      return (
        <MallDetailScreen 
          mallId={selectedMallId} 
          onBack={() => setSelectedMallId(null)} 
          onNavigateToDirections={setDirectionMallId}
        />
      );
    }

    switch(activeTab) {
      case 'dashboard':
        return <DashboardScreen onNavigateToDetail={setSelectedMallId} favorites={favorites} onToggleFavorite={toggleFavorite} />;
      case 'favorites':
        return <FavoritesScreen onNavigateToDetail={setSelectedMallId} favorites={favorites} onToggleFavorite={toggleFavorite} />;
      case 'malls':
        return <MallsScreen onNavigateToDetail={setSelectedMallId} favorites={favorites} onToggleFavorite={toggleFavorite} />;
      case 'profile':
        return <ProfileScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* Bottom Tab Bar */}
      {!selectedMallId && !directionMallId && (
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('dashboard')}>
            <Ionicons name={activeTab === 'dashboard' ? 'home' : 'home-outline'} size={24} color={activeTab === 'dashboard' ? '#1E3A8A' : '#9ca3af'} />
            <Text style={[styles.tabText, activeTab === 'dashboard' && styles.tabTextActive]}>Ana Sayfa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('favorites')}>
            <Ionicons name={activeTab === 'favorites' ? 'star' : 'star-outline'} size={24} color={activeTab === 'favorites' ? '#1E3A8A' : '#9ca3af'} />
            <Text style={[styles.tabText, activeTab === 'favorites' && styles.tabTextActive]}>Favoriler</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('malls')}>
            <Ionicons name={activeTab === 'malls' ? 'business' : 'business-outline'} size={24} color={activeTab === 'malls' ? '#1E3A8A' : '#9ca3af'} />
            <Text style={[styles.tabText, activeTab === 'malls' && styles.tabTextActive]}>AVM'ler</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('profile')}>
            <Ionicons name={activeTab === 'profile' ? 'person' : 'person-outline'} size={24} color={activeTab === 'profile' ? '#1E3A8A' : '#9ca3af'} />
            <Text style={[styles.tabText, activeTab === 'profile' && styles.tabTextActive]}>Profil</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { flex: 1 },
  screen: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 20, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  logoContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  logoImage: { width: 140, height: 40 },
  greetingText: { fontSize: 15, color: '#6B7280', fontWeight: '500' },
  pageHeader: { paddingHorizontal: 20, paddingTop: 40, paddingBottom: 20, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  pageTitle: { fontSize: 24, fontWeight: '700', color: '#1E3A8A' },
  profileAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center' },
  statsContainer: { flexDirection: 'row', padding: 20, gap: 15 },
  statCard: { flex: 1, backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2, alignItems: 'center' },
  statNumber: { fontSize: 32, fontWeight: '800', color: '#1E3A8A' },
  statLabel: { fontSize: 13, color: '#6B7280', marginTop: 4, fontWeight: '600' },
  sectionHeader: { paddingHorizontal: 20, marginTop: 10, marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 12, marginTop: 20 },
  horizontalScroll: { paddingLeft: 20 },
  mallCardHorizontal: { width: 280, backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, marginRight: 15, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2, marginBottom: 20 },
  mallCardVertical: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, marginBottom: 15, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  mallCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  mallCardTitle: { fontSize: 17, fontWeight: '700', color: '#1E3A8A', flex: 1, paddingRight: 10 },
  mallCardLocation: { fontSize: 14, color: '#6B7280', marginBottom: 12 },
  mallCardSpots: { fontSize: 14, color: '#4B5563' },
  progressContainer: { height: 6, backgroundColor: '#e5e7eb', borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  progressBar: { height: '100%', borderRadius: 3 },
  progressText: { fontSize: 12, color: '#6B7280', textAlign: 'right', fontWeight: '500' },
  badgeContainer: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  detailHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 20, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  backBtn: { padding: 8, marginLeft: -8 },
  detailTitle: { fontSize: 18, fontWeight: '700', color: '#1E3A8A' },
  overviewCard: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 25 },
  overviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  overviewMallName: { fontSize: 20, fontWeight: '800', color: '#111827' },
  overviewLocation: { fontSize: 15, color: '#6B7280' },
  counterContainer: { alignItems: 'center', marginVertical: 10 },
  counterCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#FFFFFF', borderWidth: 8, borderColor: '#10B981', justifyContent: 'center', alignItems: 'center', shadowColor: '#10B981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 10, elevation: 5 },
  counterNumber: { fontSize: 40, fontWeight: '800', color: '#111827' },
  counterLabel: { fontSize: 14, fontWeight: '600', color: '#6B7280', marginTop: -4 },
  statsCardGrid: { backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', paddingHorizontal: 20 },
  statsDataRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  statsDataRowBorder: { borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  statDotContainer: { flexDirection: 'row', alignItems: 'center' },
  statDot: { width: 12, height: 12, borderRadius: 6, marginRight: 10 },
  statName: { fontSize: 15, fontWeight: '500', color: '#374151' },
  statValueGrid: { fontSize: 16, fontWeight: '700', color: '#111827' },
  actionContainer: { marginTop: 30 },
  primaryButton: { backgroundColor: '#1E3A8A', paddingVertical: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#1E3A8A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 4 },
  primaryButtonText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  tabBar: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingVertical: 10, paddingBottom: 25 },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontSize: 12, marginTop: 4, color: '#9CA3AF', fontWeight: '600' },
  tabTextActive: { color: '#1E3A8A', fontWeight: '700' },
  
  // Directions Screen Styles
  floorPlanContainer: { alignItems: 'center', marginVertical: 20 },
  mockFloorPlan: { width: '100%', height: 300, backgroundColor: '#E5E7EB', borderRadius: 16, padding: 20, position: 'relative', overflow: 'hidden' },
  mockRoad: { position: 'absolute', bottom: 40, left: 0, right: 0, height: 40, backgroundColor: '#9CA3AF', justifyContent: 'center' },
  mockCar: { width: 30, height: 20, backgroundColor: '#1E3A8A', borderRadius: 4, marginLeft: 20 },
  parkingRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  parkingSlot: { width: 60, height: 100, borderWidth: 2, borderColor: '#FFFFFF', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  occupiedSlot: { backgroundColor: '#FCA5A5' },
  emptySlot: { backgroundColor: '#86EFAC', borderWidth: 3, borderColor: '#10B981' },
  spotText: { fontSize: 12, fontWeight: '700', color: '#065F46', marginTop: 4 },
  routeLine: { position: 'absolute', bottom: 60, left: 40, width: 200, height: 120, borderLeftWidth: 4, borderTopWidth: 4, borderColor: '#3B82F6', borderStyle: 'dashed' },
  directionInfoCard: { backgroundColor: '#DBEAFE', borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  directionGuideText: { fontSize: 16, fontWeight: '600', color: '#1E3A8A', marginBottom: 4 },
  directionDestText: { fontSize: 14, color: '#3B82F6', fontWeight: '500' },

  // Profile Screen Styles
  profileHeader: { alignItems: 'center', paddingVertical: 30 },
  profileAvatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  profileName: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  profileEmail: { fontSize: 15, color: '#6B7280' },
  profileStatsRow: { flexDirection: 'row', justifyContent: 'space-evenly', marginBottom: 30, paddingHorizontal: 20 },
  profileStatItem: { alignItems: 'center', flex: 1, backgroundColor: '#FFFFFF', paddingVertical: 15, marginHorizontal: 10, borderRadius: 16, borderWidth: 1, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  profileStatVal: { fontSize: 20, fontWeight: '800', color: '#1E3A8A' },
  profileStatLabel: { fontSize: 13, color: '#6B7280', marginTop: 4, fontWeight: '500' },
  profileSection: { paddingHorizontal: 20, marginBottom: 25 },
  profileSectionTitle: { fontSize: 16, fontWeight: '700', color: '#374151', marginBottom: 12, marginLeft: 5 },
  profileItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#F3F4F6' },
  profileItemAction: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#F3F4F6' },
  profileItemText: { fontSize: 15, color: '#111827', marginLeft: 12, fontWeight: '500' },
  logoutButton: { marginHorizontal: 20, marginBottom: 50, backgroundColor: '#FEE2E2', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  logoutButtonText: { fontSize: 16, fontWeight: '700', color: '#DC2626' }
});
