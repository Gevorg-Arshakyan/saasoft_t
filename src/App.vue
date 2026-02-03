<script setup lang="ts">
import { useAccountStore } from './store/accounts';
import AccountItem from './components/AccountItem.vue';

const store = useAccountStore();
</script>

<template>
  <div class="max-w-6xl mx-auto p-8">
    <div class="flex items-center gap-4 mb-8">
      <h1 class="text-2xl font-bold">Учетные записи</h1>
      <button 
        @click="store.addAccount"
        class="w-10 h-10 flex items-center justify-center border-2 border-gray-200 rounded text-gray-400 hover:border-blue-500 hover:text-blue-500 transition-colors text-2xl font-light"
      >
        +
      </button>
    </div>

    <div class="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center gap-3 mb-8">
      <div class="w-6 h-6 flex items-center justify-center border border-blue-400 rounded-full text-blue-500 text-xs font-bold">
        ?
      </div>
      <p class="text-sm text-gray-600">
        Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
      </p>
    </div>

    <div v-if="store.accounts.length > 0">
      <div class="grid grid-cols-[1fr_200px_1fr_1fr_40px] gap-4 mb-2 text-gray-400 text-sm">
        <div>Метки</div>
        <div>Тип записи</div>
        <div>Логин</div>
        <div>Пароль</div>
        <div></div>
      </div>

      <AccountItem 
        v-for="account in store.accounts" 
        :key="account.id" 
        :account="account" 
      />
    </div>
    <div v-else class="text-center py-12 text-gray-400 bg-white rounded-lg border-2 border-dashed">
      Нажмите +, чтобы добавить новую учетную запись
    </div>
  </div>
</template>

<style>
</style>
