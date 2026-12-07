import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { Button } from '../components/Button';
import { useApp } from '../hooks/useApp';
import api from '../services/api';
import { formatPrice } from '../utils/format';
import { colors } from '../utils/theme';

const METHODS = ['Credit / Debit Card', 'Apple / Google Pay', 'Cash on Delivery'];

export const CheckoutScreen: React.FC<{ navigation: any; route: any }> = ({
  navigation,
  route
}) => {
  const { user, refreshCart, showToast } = useApp();
  const { subtotal = 0, shipping = 0, total = 0 } = route.params || {};
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(METHODS[0]);
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (!fullName.trim() || !phone.trim() || !street.trim() || !city.trim() || !postalCode.trim()) {
      return showToast('Please complete all shipping fields', 'error');
    }

    try {
      setLoading(true);
      await api.post('/order', {
        shippingAddress: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          street: street.trim(),
          city: city.trim(),
          postalCode: postalCode.trim()
        },
        paymentMethod
      });
      await refreshCart();
      showToast('Order placed successfully!', 'success');
      navigation.navigate('Tabs', { screen: 'Profile' });
    } catch (err: any) {
      showToast(err?.response?.data?.message || 'Failed to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.section}>Shipping Address</Text>
        <View style={styles.card}>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full Name"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number"
            placeholderTextColor={colors.muted}
            keyboardType="phone-pad"
            style={styles.input}
          />
          <TextInput
            value={street}
            onChangeText={setStreet}
            placeholder="Street Address"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <View style={styles.row}>
            <TextInput
              value={city}
              onChangeText={setCity}
              placeholder="City"
              placeholderTextColor={colors.muted}
              style={[styles.input, { flex: 1 }]}
            />
            <TextInput
              value={postalCode}
              onChangeText={setPostalCode}
              placeholder="Postal Code"
              placeholderTextColor={colors.muted}
              style={[styles.input, { width: 120 }]}
            />
          </View>
        </View>

        <Text style={styles.section}>Payment Method</Text>
        <View style={styles.card}>
          {METHODS.map((m) => (
            <Pressable
              key={m}
              onPress={() => setPaymentMethod(m)}
              style={[styles.method, paymentMethod === m && styles.methodActive]}
            >
              <Text style={[styles.methodText, paymentMethod === m && styles.methodTextActive]}>
                {m}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>Payment Summary</Text>
        <View style={styles.card}>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Subtotal</Text>
            <Text style={styles.sumVal}>{formatPrice(subtotal)}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Shipping</Text>
            <Text style={styles.sumVal}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</Text>
          </View>
          <View style={[styles.sumRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Order Total</Text>
            <Text style={styles.totalVal}>{formatPrice(total)}</Text>
          </View>
        </View>

        <Button title="Place Order" onPress={placeOrder} loading={loading} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 16, gap: 12, paddingBottom: 32 },
  section: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 4 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border
  },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14.5,
    color: colors.text
  },
  row: { flexDirection: 'row', gap: 10 },
  method: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border
  },
  methodActive: { borderColor: colors.primary, backgroundColor: colors.lightBlue },
  methodText: { fontSize: 14, fontWeight: '600', color: colors.text },
  methodTextActive: { color: colors.primary, fontWeight: '800' },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between' },
  sumLabel: { fontSize: 14, color: colors.muted },
  sumVal: { fontSize: 14, fontWeight: '700', color: colors.text },
  totalRow: { borderTopWidth: 1, borderColor: colors.border, paddingTop: 10 },
  totalLabel: { fontSize: 16, fontWeight: '800', color: colors.text },
  totalVal: { fontSize: 18, fontWeight: '900', color: colors.primary }
});
