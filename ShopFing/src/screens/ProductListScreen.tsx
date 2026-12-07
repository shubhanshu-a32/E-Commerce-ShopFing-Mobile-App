import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeleton';
import { Product } from '../context/AppContext';
import { useApp } from '../hooks/useApp';
import api from '../services/api';
import { CATEGORIES, colors } from '../utils/theme';

const SORTS = [
  { key: 'newest', label: 'Newest' },
  { key: 'price_asc', label: 'Price ↑' },
  { key: 'price_desc', label: 'Price ↓' },
  { key: 'rating', label: 'Top Rated' }
];

export const ProductListScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route
}) => {
  const { addToCart, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(route?.params?.category || 'All');
  const [sort, setSort] = useState('newest');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (route?.params?.category) setCategory(route.params.category);
  }, [route?.params?.category]);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/products', {
        params: { search: search.trim() || undefined, category, sort }
      });
      setProducts(data.products || []);
    } catch {
      showToast('Unable to load products', 'error');
    } finally {
      setLoading(false);
    }
  }, [category, search, showToast, sort]);

  useEffect(() => {
    const timer = setTimeout(fetchProducts, 250);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.top}>
        <Text style={styles.heading}>Shop All</Text>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search electronics, shoes, watches..."
          placeholderTextColor={colors.muted}
          style={styles.search}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <Pressable
                key={c}
                onPress={() => setCategory(c)}
                style={[styles.pill, active && styles.pillActive]}
              >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>{c}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sorts}>
          {SORTS.map((s) => {
            const active = sort === s.key;
            return (
              <Pressable
                key={s.key}
                onPress={() => setSort(s.key)}
                style={[styles.sortChip, active && styles.sortChipActive]}
              >
                <Text style={[styles.sortText, active && styles.sortTextActive]}>{s.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {loading ? (
        <View style={styles.skeletonGrid}>
          {[1, 2, 3, 4].map((i) => (
            <ProductCardSkeleton key={i} width="48%" />
          ))}
        </View>
      ) : (
        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item._id}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No matching products found.</Text>}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item._id })}
              onAdd={() => addToCart(item._id, 1).catch(() => showToast('Failed to add', 'error'))}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  top: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8, gap: 10 },
  heading: { fontSize: 24, fontWeight: '900', color: colors.text },
  search: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14.5,
    color: colors.text
  },
  pills: { gap: 8 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: colors.border
  },
  pillActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText: { fontSize: 12.5, fontWeight: '700', color: colors.text },
  pillTextActive: { color: '#FFF' },
  sorts: { gap: 8 },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: colors.lightBlue
  },
  sortChipActive: { backgroundColor: colors.text },
  sortText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  sortTextActive: { color: '#FFF' },
  list: { padding: 16, gap: 12 },
  column: { gap: 12 },
  skeletonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, padding: 16 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 48, fontSize: 15 }
});
