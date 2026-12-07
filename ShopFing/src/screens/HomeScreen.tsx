import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import logo from '../assets/ShopFing.png';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { ProductCardSkeleton } from '../components/Skeleton';
import { Product } from '../context/AppContext';
import { useApp } from '../hooks/useApp';
import api from '../services/api';
import { CATEGORIES, colors } from '../utils/theme';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { user, addToCart, showToast } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadProducts = useCallback(async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data.products || []);
    } catch {
      showToast('Failed to load products', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const featured = products.filter((p) => p.featured);
  const trending = products.filter((p) => p.trending);
  const offers = products.filter((p) => !!p.offerTag);

  const openDetail = (productId: string) =>
    navigation.navigate('ProductDetail', { productId });

  const openShop = (params?: { category?: string; filter?: string }) =>
    navigation.navigate('Shop', params || {});

  const handleAdd = async (id: string) => {
    try {
      await addToCart(id, 1);
    } catch {
      showToast('Could not add to cart', 'error');
    }
  };

  const renderSlider = (items: Product[]) =>
    loading ? (
      <View style={styles.skeletonRow}>
        <ProductCardSkeleton width={172} />
        <ProductCardSkeleton width={172} />
      </View>
    ) : (
      <FlatList
        data={items}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sliderContent}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={{ marginRight: 12 }}>
            <ProductCard
              product={item}
              width={172}
              onPress={() => openDetail(item._id)}
              onAdd={() => handleAdd(item._id)}
            />
          </View>
        )}
      />
    );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadProducts();
            }}
          />
        }
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Image source={logo} style={styles.logo} />
            <View>
              <Text style={styles.brand}>ShopFing</Text>
              <Text style={styles.greeting}>Hi, {user?.name?.split(' ')[0] || 'Shopper'}</Text>
            </View>
          </View>
          <Pressable style={styles.searchPill} onPress={() => openShop()}>
            <Text style={styles.searchText}>Search products...</Text>
          </Pressable>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>SEASON SALE • UP TO 25% OFF</Text>
          </View>
          <Text style={styles.heroTitle}>Upgrade Your Everyday Essentials</Text>
          <Text style={styles.heroSub}>Free shipping on orders over ₹999</Text>
          <Pressable style={styles.heroBtn} onPress={() => openShop()}>
            <Text style={styles.heroBtnText}>Explore Collection</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Categories" onSeeAll={() => openShop()} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
          >
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={styles.catChip}
                onPress={() => openShop({ category: cat })}
              >
                <Text style={styles.catText}>{cat}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Featured Products" onSeeAll={() => openShop()} />
          {renderSlider(featured)}
        </View>

        <View style={styles.section}>
          <SectionHeader title="Special Offers" onSeeAll={() => openShop()} />
          {renderSlider(offers)}
        </View>

        <View style={[styles.section, { marginBottom: 24 }]}>
          <SectionHeader title="Trending Now" onSeeAll={() => openShop()} />
          {renderSlider(trending)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 38, height: 38, borderRadius: 10 },
  brand: { fontSize: 17, fontWeight: '900', color: colors.text },
  greeting: { fontSize: 12, color: colors.muted },
  searchPill: {
    flex: 1,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  searchText: { color: colors.muted, fontSize: 13 },
  hero: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 20,
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10
  },
  heroBadgeText: { fontSize: 10.5, fontWeight: '800', color: colors.text },
  heroTitle: { fontSize: 22, fontWeight: '900', color: '#FFF', lineHeight: 28 },
  heroSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 6, marginBottom: 14 },
  heroBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12
  },
  heroBtnText: { color: colors.primary, fontWeight: '800', fontSize: 13.5 },
  section: { marginBottom: 20 },
  catRow: { paddingHorizontal: 16, gap: 8 },
  catChip: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20
  },
  catText: { fontSize: 13, fontWeight: '700', color: colors.text },
  sliderContent: { paddingHorizontal: 16 },
  skeletonRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 16 }
});
