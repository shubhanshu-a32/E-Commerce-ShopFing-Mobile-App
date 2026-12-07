import React from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { useApp } from '../hooks/useApp';
import { formatPrice } from '../utils/format';
import { colors } from '../utils/theme';

export const CartScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { cart, subtotal, updateCartQty, removeFromCart, showToast } = useApp();
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 79;
  const total = subtotal + shipping;

  const changeQty = (productId: string, qty: number) =>
    updateCartQty(productId, qty).catch(() => showToast('Failed to update cart', 'error'));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.heading}>Your Cart</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.product._id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Your cart is empty</Text>
            <Text style={styles.emptySub}>Browse products and add your favorites.</Text>
            <Button title="Start Shopping" onPress={() => navigation.navigate('Shop')} />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.product.images[0] }} style={styles.thumb} />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {item.product.title}
              </Text>
              <Text style={styles.price}>{formatPrice(item.product.price)}</Text>
              <View style={styles.controls}>
                <Pressable
                  onPress={() => changeQty(item.product._id, item.quantity - 1)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtySymbol}>−</Text>
                </Pressable>
                <Text style={styles.qty}>{item.quantity}</Text>
                <Pressable
                  onPress={() => changeQty(item.product._id, item.quantity + 1)}
                  style={styles.qtyBtn}
                >
                  <Text style={styles.qtySymbol}>+</Text>
                </Pressable>
                <Pressable
                  onPress={() =>
                    removeFromCart(item.product._id).catch(() => showToast('Remove failed', 'error'))
                  }
                  style={styles.removeBtn}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />

      {cart.length > 0 && (
        <View style={styles.summary}>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Subtotal</Text>
            <Text style={styles.sumVal}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Shipping</Text>
            <Text style={styles.sumVal}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</Text>
          </View>
          <View style={[styles.sumRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>{formatPrice(total)}</Text>
          </View>
          <Button
            title="Proceed to Checkout"
            onPress={() => navigation.navigate('Checkout', { subtotal, shipping, total })}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  heading: { fontSize: 24, fontWeight: '900', color: colors.text, paddingHorizontal: 16, paddingTop: 8 },
  list: { padding: 16, gap: 12, flexGrow: 1 },
  row: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border
  },
  thumb: { width: 84, height: 84, borderRadius: 12, backgroundColor: '#EEF2F7' },
  info: { flex: 1, justifyContent: 'space-between' },
  title: { fontSize: 14, fontWeight: '700', color: colors.text },
  price: { fontSize: 15, fontWeight: '800', color: colors.primary },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.lightBlue,
    alignItems: 'center',
    justifyContent: 'center'
  },
  qtySymbol: { fontSize: 16, fontWeight: '800', color: colors.primary },
  qty: { fontSize: 14, fontWeight: '700', color: colors.text, minWidth: 18, textAlign: 'center' },
  removeBtn: { marginLeft: 'auto' },
  removeText: { color: colors.danger, fontSize: 12.5, fontWeight: '700' },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 10 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  emptySub: { fontSize: 14, color: colors.muted, marginBottom: 8 },
  summary: {
    backgroundColor: '#FFF',
    padding: 16,
    borderTopWidth: 1,
    borderColor: colors.border,
    gap: 8
  },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between' },
  sumLabel: { fontSize: 14, color: colors.muted },
  sumVal: { fontSize: 14, fontWeight: '700', color: colors.text },
  totalRow: { borderTopWidth: 1, borderColor: colors.border, paddingTop: 8, marginBottom: 6 },
  totalLabel: { fontSize: 16, fontWeight: '800', color: colors.text },
  totalVal: { fontSize: 18, fontWeight: '900', color: colors.primary }
});
