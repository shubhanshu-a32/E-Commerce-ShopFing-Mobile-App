import React, { useCallback, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { OrderSkeleton } from '../components/Skeleton';
import { useApp } from '../hooks/useApp';
import api from '../services/api';
import { formatDate, formatPrice } from '../utils/format';
import { colors } from '../utils/theme';

interface Order {
  _id: string;
  items: { title: string; quantity: number; price: number }[];
  total: number;
  status: string;
  createdAt: string;
}

export const ProfileScreen: React.FC = () => {
  const { user, logout, showToast } = useApp();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadOrders = useCallback(async () => {
    try {
      const { data } = await api.get('/orders');
      setOrders(data.orders || []);
    } catch {
      showToast('Could not load orders', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [showToast]);

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, [loadOrders])
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadOrders();
            }}
          />
        }
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={styles.heading}>Profile</Text>
            <View style={styles.userCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {(user?.name?.[0] || 'S').toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{user?.name}</Text>
                <Text style={styles.email}>{user?.email}</Text>
              </View>
            </View>
            <Button title="Logout" variant="danger" onPress={logout} />
            <Text style={styles.sectionTitle}>Order History</Text>
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <View style={{ gap: 12 }}>
              <OrderSkeleton />
              <OrderSkeleton />
            </View>
          ) : (
            <Text style={styles.empty}>No orders placed yet.</Text>
          )
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderTop}>
              <Text style={styles.orderId}>Order #{item._id.slice(-6).toUpperCase()}</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.orderDate}>{formatDate(item.createdAt)}</Text>
            <Text style={styles.orderItems} numberOfLines={2}>
              {item.items.map((i) => `${i.quantity}× ${i.title}`).join(', ')}
            </Text>
            <Text style={styles.orderTotal}>{formatPrice(item.total)}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 16, gap: 12 },
  headerBlock: { gap: 14, marginBottom: 6 },
  heading: { fontSize: 24, fontWeight: '900', color: colors.text },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: { color: '#FFF', fontSize: 22, fontWeight: '900' },
  name: { fontSize: 17, fontWeight: '800', color: colors.text },
  email: { fontSize: 13.5, color: colors.muted, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 6 },
  orderCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border
  },
  orderTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 14, fontWeight: '800', color: colors.text },
  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8
  },
  statusText: { fontSize: 11.5, fontWeight: '800', color: '#15803D' },
  orderDate: { fontSize: 12, color: colors.muted },
  orderItems: { fontSize: 13, color: colors.text },
  orderTotal: { fontSize: 16, fontWeight: '900', color: colors.primary, marginTop: 2 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 20, fontSize: 14 }
});
