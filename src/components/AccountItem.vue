<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import type { Account, AccountType, Label } from '../types';
import { useAccountStore } from '../store/accounts';

const props = defineProps<{
  account: Account;
}>();

const store = useAccountStore();

const localLabels = ref('');
const localType = ref<AccountType>(props.account.type);
const localLogin = ref(props.account.login);
const localPassword = ref(props.account.password || '');

const errors = ref({
  login: false,
  password: false,
});
const showPassword = ref(false);
onMounted(() => {
  localLabels.value = props.account.labels.map(l => l.text).join('; ');
});
watch(localType, (newType) => {
  if (newType === 'LDAP') {
    localPassword.value = '';
    errors.value.password = false;
  }
  handleUpdate();
});

const parseLabels = (str: string): Label[] => {
  return str
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0)
    .map(text => ({ text }));
};

const validate = () => {
  errors.value.login = !localLogin.value.trim() || localLogin.value.length > 100;
  
  if (localType.value === 'Локальная') {
    errors.value.password = !localPassword.value.trim() || localPassword.value.length > 100;
  } else {
    errors.value.password = false;
  }

  return !errors.value.login && !errors.value.password;
};

const handleUpdate = () => {
  const isValid = validate();
  
  store.updateAccount(props.account.id, {
    labels: parseLabels(localLabels.value),
    type: localType.value,
    login: localLogin.value,
    password: localType.value === 'Локальная' ? localPassword.value : null,
  });
};

const handleBlur = () => {
  handleUpdate();
};

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};
</script>

<template>
  <div class="grid grid-cols-[1fr_200px_1fr_1fr_40px] gap-4 items-start mb-4">
    <div class="flex flex-col">
      <input
        v-model="localLabels"
        type="text"
        maxlength="50"
        @blur="handleBlur"
        placeholder="Метки"
        class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
        :class="{'border-red-500': localLabels.length > 50}"
      />
    </div>

    <div class="flex flex-col">
      <select
        v-model="localType"
        @change="handleUpdate"
        class="w-full px-3 py-2 border rounded bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
      >
        <option value="LDAP">LDAP</option>
        <option value="Локальная">Локальная</option>
      </select>
    </div>

    <div class="flex flex-col">
      <input
        v-model="localLogin"
        type="text"
        maxlength="100"
        @blur="handleBlur"
        placeholder="Логин"
        class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors"
        :class="{'border-red-500': errors.login}"
      />
    </div>

    <div class="flex flex-col relative">
      <template v-if="localType === 'Локальная'">
        <input
          v-model="localPassword"
          :type="showPassword ? 'text' : 'password'"
          maxlength="100"
          @blur="handleBlur"
          placeholder="Пароль"
          class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500 transition-colors pr-10"
          :class="{'border-red-500': errors.password}"
        />
        <button 
          @click="togglePassword"
          type="button"
          class="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
        >
          <svg v-if="showPassword" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
        </button>
      </template>
      <div v-else class="w-full px-3 py-2 border rounded bg-gray-50 border-gray-200 h-[42px]"></div>
    </div>

    <button
      @click="store.removeAccount(account.id)"
      class="mt-2 text-gray-400 hover:text-red-500 transition-colors"
    >
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
      </svg>
    </button>
  </div>
</template>
