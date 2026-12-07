import axios from 'axios';
import { NativeModules, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const getBaseUrl = () => {
  const scriptURL: string =
    NativeModules.SourceCode?.getConstants?.().scriptURL ||
    NativeModules.SourceCode?.scriptURL ||
    '';
  const match = scriptURL.match(/^https?:\/\/([^/:]+)/);
  if (match?.[1]) {
    return `http://${match[1]}:5001`;
  }
  return Platform.OS === 'android' ? 'http://192.168.1.10:5001' : 'http://localhost:5001';
};

export const API_BASE_URL = getBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('shopfing_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
