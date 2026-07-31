import * as SecureStore from 'expo-secure-store';

import type { SecureKeyValueStorage } from './storage.types';

export const secureStorage: SecureKeyValueStorage = {
  async get(key: string): Promise<string | null> {
    if (!(await SecureStore.isAvailableAsync())) return null;
    return SecureStore.getItemAsync(key);
  },
  async set(key: string, value: string): Promise<void> {
    if (!(await SecureStore.isAvailableAsync())) {
      throw new Error('Secure storage is not available on this platform.');
    }
    return SecureStore.setItemAsync(key, value, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  },
  async remove(key: string): Promise<void> {
    if (!(await SecureStore.isAvailableAsync())) return;
    return SecureStore.deleteItemAsync(key);
  },
};
