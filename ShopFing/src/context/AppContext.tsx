import React, { createContext, useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  stock: number;
  featured: boolean;
  trending: boolean;
  offerTag: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextValue {
  user: User | null;
  booting: boolean;
  cart: CartItem[];
  subtotal: number;
  cartCount: number;
  toast: ToastState | null;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateCartQty: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
}

export const AppContext = createContext<AppContextValue>({} as AppContextValue);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [booting, setBooting] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2600);
  }, []);

  const syncCartState = (data: { items: CartItem[]; subtotal: number; count: number }) => {
    setCart(data.items || []);
    setSubtotal(data.subtotal || 0);
    setCartCount(data.count || 0);
  };

  const refreshCart = useCallback(async () => {
    try {
      const { data } = await api.get('/cart');
      syncCartState(data);
    } catch {
      syncCartState({ items: [], subtotal: 0, count: 0 });
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const [token, savedUser] = await Promise.all([
          AsyncStorage.getItem('shopfing_token'),
          AsyncStorage.getItem('shopfing_user')
        ]);
        if (token && savedUser) {
          setUser(JSON.parse(savedUser));
          await refreshCart();
        }
      } finally {
        setTimeout(() => setBooting(false), 1600);
      }
    })();
  }, [refreshCart]);

  const persistAuth = async (token: string, nextUser: User) => {
    await AsyncStorage.setItem('shopfing_token', token);
    await AsyncStorage.setItem('shopfing_user', JSON.stringify(nextUser));
    setUser(nextUser);
    await refreshCart();
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post('/login', { email, password });
    await persistAuth(data.token, data.user);
    showToast(`Welcome back, ${data.user.name}`, 'success');
  };

  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post('/register', { name, email, password });
    await persistAuth(data.token, data.user);
    showToast('Account created successfully', 'success');
  };

  const logout = async () => {
    await Promise.all([
      AsyncStorage.removeItem('shopfing_token'),
      AsyncStorage.removeItem('shopfing_user')
    ]);
    setUser(null);
    syncCartState({ items: [], subtotal: 0, count: 0 });
    showToast('Signed out', 'info');
  };

  const addToCart = async (productId: string, quantity = 1) => {
    const { data } = await api.post('/cart', { productId, quantity });
    syncCartState(data);
    showToast('Added to cart', 'success');
  };

  const updateCartQty = async (productId: string, quantity: number) => {
    const { data } = await api.patch(`/cart/${productId}`, { quantity });
    syncCartState(data);
  };

  const removeFromCart = async (productId: string) => {
    const { data } = await api.delete(`/cart/${productId}`);
    syncCartState(data);
    showToast('Removed from cart', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        user,
        booting,
        cart,
        subtotal,
        cartCount,
        toast,
        showToast,
        login,
        register,
        logout,
        refreshCart,
        addToCart,
        updateCartQty,
        removeFromCart
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
