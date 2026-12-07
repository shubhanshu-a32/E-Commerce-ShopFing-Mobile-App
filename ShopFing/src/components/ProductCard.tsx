import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Product } from '../context/AppContext';
import { formatPrice } from '../utils/format';
import { colors } from '../utils/theme';

interface Props {
  product: Product;
  onPress: () => void;
  onAdd?: () => void;
  width?: number;
}

export const ProductCard: React.FC<Props> = ({ product, onPress, onAdd, width }) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [
      styles.card,
      width ? { width } : styles.flexCard,
      pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 }
    ]}
  >
    <View style={styles.imageWrap}>
      <Image source={{ uri: product.images[0] }} style={styles.image} resizeMode="cover" />
      {!!product.offerTag && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{product.offerTag}</Text>
        </View>
      )}
    </View>
    <View style={styles.body}>
      <Text style={styles.category} numberOfLines={1}>
        {product.category}
      </Text>
      <Text style={styles.title} numberOfLines={2}>
        {product.title}
      </Text>
      <View style={styles.ratingRow}>
        <Text style={styles.star}>★ {product.rating.toFixed(1)}</Text>
        <Text style={styles.reviews}>({product.reviewsCount})</Text>
      </View>
      <View style={styles.footer}>
        <View>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {!!product.originalPrice && product.originalPrice > product.price && (
            <Text style={styles.original}>{formatPrice(product.originalPrice)}</Text>
          )}
        </View>
        {onAdd && (
          <Pressable
            onPress={(e) => {
              e.stopPropagation();
              onAdd();
            }}
            style={styles.addBtn}
          >
            <Text style={styles.addText}>+</Text>
          </Pressable>
        )}
      </View>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border
  },
  flexCard: { flex: 1 },
  imageWrap: { height: 145, backgroundColor: '#EEF2F7', position: 'relative' },
  image: { width: '100%', height: '100%' },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8
  },
  badgeText: { fontSize: 10, fontWeight: '800', color: colors.text },
  body: { padding: 11, gap: 4 },
  category: { fontSize: 11, fontWeight: '600', color: colors.primary, textTransform: 'uppercase' },
  title: { fontSize: 13.5, fontWeight: '700', color: colors.text, minHeight: 36 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  star: { fontSize: 12, fontWeight: '700', color: '#F59E0B' },
  reviews: { fontSize: 11, color: colors.muted },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4 },
  price: { fontSize: 15, fontWeight: '800', color: colors.text },
  original: { fontSize: 11, color: colors.muted, textDecorationLine: 'line-through' },
  addBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  addText: { color: '#FFF', fontSize: 18, fontWeight: '700', lineHeight: 20 }
});
