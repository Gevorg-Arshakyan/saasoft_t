import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Account } from '../types';

export const useAccountStore = defineStore('accounts', () => {
  const savedAccounts = localStorage.getItem('accounts');
  const accounts = ref<Account[]>(savedAccounts ? JSON.parse(savedAccounts) : []);

  watch(accounts, (newAccounts) => {
    localStorage.setItem('accounts', JSON.stringify(newAccounts));
  }, { deep: true });

  const addAccount = () => {
    accounts.value.push({
      id: crypto.randomUUID(),
      labels: [],
      type: 'Локальная',
      login: '',
      password: '',
    });
  };

  const removeAccount = (id: string) => {
    accounts.value = accounts.value.filter(a => a.id !== id);
  };

  const updateAccount = (id: string, updates: Partial<Account>) => {
    const index = accounts.value.findIndex(a => a.id === id);
    if (index !== -1) {
      const updated = { ...accounts.value[index], ...updates };
      
      if (updates.type === 'LDAP') {
        updated.password = null;
      }
      
      accounts.value[index] = updated;
    }
  };

  return { accounts, addAccount, removeAccount, updateAccount };
});
