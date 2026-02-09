<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const RegistrationButton = ref(false);

const navItems = ref([
  { 
    name: "Яндекс", 
    routeName: 'Yandex'
  },
  { 
    name: "VK Group", 
    routeName: 'VK'
  },
  { 
    name: "Kaspersky", 
    routeName: 'Kasp'
  }, 
  { 
    name: "Сбер", 
    routeName: 'Sber'
  },
  { 
    name: "Ozon", 
    routeName: 'Ozon'
  },
]);

const navigate = (item) => {
  router.push({name: item.routeName});
};

const goHome = () => {
  router.push('/');
};

const goLogin = () => {
  router.push({name: 'SingIn'});
  RegistrationButton.value = false;
};

const goRegister = () => {
  router.push({name: 'Registr'});
  RegistrationButton.value = false;
};

const openRegBut = () => {
  RegistrationButton.value = true;
};

const closeRegBut = () => {
  RegistrationButton.value = false;
};

</script>

<template>
  <header>
    <nav>
      <ul>
        <li class="logo">
          <button @click="goHome" class="logoPNG">
            Logo
          </button>
        </li>
        <li v-for="item in navItems" :key="item.name">
          <button @click="navigate(item)">
            {{ item.name }}
          </button>
        </li>
        <li class = "Reg">
          <button @mouseenter="openRegBut"  @mouseleave="closeRegBut">
            Регистрация &bigtriangledown;
          </button>
          
          <div v-if="RegistrationButton" class = "SingIn" @mouseenter="openRegBut" @mouseleave="closeRegBut">
            <button @click="goLogin">
              Вход
            </button>
            <button @click="goRegister">
              Регистрация
            </button>
          </div>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
@import './header.css'
</style>