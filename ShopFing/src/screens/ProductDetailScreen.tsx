import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { SectionHeader } from '../components/SectionHeader';
import { DetailSkeleton } from '../components/Skeleton';
import { Product } from '../context/AppContext';
import { useApp } from '../hooks/useApp';
import api from '../services/api';
import { formatPrice } from '../utils/format';
import { colors } from '../utils/theme';

const { width } = Dimensions.get('window');

export const ProductDetailScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route
}) => {
  const { productId } = route.params;
  const { addToCart, showToast } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products/${productId}`);
        setProduct(data.product);
        setRelated(data.related || []);
      } catch {
        showToast('Failed to load product details', 'error');
      } finally {
        setLoading(false);
      }
    })();
  }, [productId, showToast]);

  const handleAdd = async () => {
    if (!product) return;
    try {
      setAdding(true);
      await addToCart(product._id, 1);
    } catch {
      showToast('Could not add item to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  if (loading || !product) {
    return <DetailSkeleton />;
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.carouselWrap}>
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(uri, idx) => `${uri}-${idx}`}
            onMomentumScrollEnd={(e) =>
              setActiveSlide(Math.round(e.nativeEvent.contentOffset.x / width))
            }
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={styles.heroImg} resizeMode="cover" />
            )}
          />
          <View style={styles.dots}>
            {product.images.map((_, i) => (
              <View key={i} style={[styles.dot, i === activeSlide && styles.dotActive]} />
            ))}
          </View>
        </View>

        <View style={styles.info}>
          <View style={styles.metaRow}>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.rating}>
              ★ {product.rating.toFixed(1)} ({product.reviewsCount} reviews)
            </Text>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {!!product.originalPrice && product.originalPrice > product.price && (
              <Text style={styles.original}>{formatPrice(product.originalPrice)}</Text>
            )}
            {!!product.offerTag && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{product.offerTag}</Text>
              </View>
            )}
          </View>

          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>

        {related.length > 0 && (
          <View style={styles.relatedWrap}>
            <SectionHeader title="Related Products" />
            <FlatList
              data={related}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => (
                <View style={{ marginRight: 12 }}>
                  <ProductCard
                    product={item}
                    width={165}
                    onPress={() => navigation.push('ProductDetail', { productId: item._id })}
                  />
                </View>
              )}
            />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Add to Cart" onPress={handleAdd} loading={adding} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg },
  carouselWrap: { position: 'relative', backgroundColor: '#FFF' },
  heroImg: { width, height: 320 },
  dots: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.5)' },
  dotActive: { width: 20, backgroundColor: colors.primary },
  info: { padding: 18, backgroundColor: '#FFF', borderBottomWidth: 1, borderColor: colors.border },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 12, fontWeight: '700', color: colors.primary, textTransform: 'uppercase' },
  rating: { fontSize: 13, fontWeight: '700', color: '#F59E0B' },
  title: { fontSize: 22, fontWeight: '900', color: colors.text, marginTop: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  price: { fontSize: 24, fontWeight: '900', color: colors.text },
  original: { fontSize: 15, color: colors.muted, textDecorationLine: 'line-through' },
  tag: { backgroundColor: colors.accent, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  tagText: { fontSize: 11, fontWeight: '800', color: colors.text },
  sectionLabel: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: 18, marginBottom: 6 },
  desc: { fontSize: 14.5, lineHeight: 22, color: colors.muted },
  relatedWrap: { marginTop: 18, marginBottom: 24 },
  footer: {
    padding: 16,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderColor: colors.border
  }
});
