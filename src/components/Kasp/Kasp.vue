<script setup>
import { reactive, onMounted, onUnmounted } from 'vue';
import Evg_Kasp from "../Picturis/Evg_Kasp.png"

const Kaspersky = reactive({
  title: "Лаборатория Касперского",
  subtitle: "Мировой лидер в области кибербезопасности",
  description: "Российская транснациональная компания, основанная в 1997 году Евгением Касперским. Сегодня это одна из крупнейших в мире компаний, специализирующихся на разработке систем защиты от киберугроз. Лаборатория Касперского предоставляет решения для дома, бизнеса и государственных организаций в более чем 200 странах мира. Компания известна своими инновационными технологиями в области обнаружения угроз и искусственного интеллекта.",
  founded: "1997 год",
  employees: "более 4 000 специалистов", 
  countries: "более 200 стран и территорий",
  users: "свыше 400 миллионов пользователей",
  founder: "Евгений Касперский",
  founderimg: Evg_Kasp,
  founderTitle: "Основатель и CEO",
  mission: "Создавать мир, свободный от киберугроз, защищая людей, бизнесы и государства. Мы верим, что безопасность в цифровом мире должна быть доступна каждому.",
  
  history: [
    { 
      year: "1997", 
      event: "Основание компании. Первый антивирус AVP" 
    },
    { 
      year: "2002", 
      event: "Открытие первого международного офиса" 
    },
    { 
      year: "2011", 
      event: "Запуск технологии песочницы (Sandbox)" 
    },
    { 
      year: "2018", 
      event: "Перенос инфраструктуры в Швейцарию" 
    },
    { 
      year: "2023", 
      event: "Запуск бесплатного антивируса в России" 
    }
  ],
  
  mainProducts: [
    {
      name: "Kaspersky Internet Security",
      icon: "🛡️",
      description: "Комплексная защита для дома"
    },
    {
      name: "Kaspersky Endpoint Security",
      icon: "💼",
      description: "Защита для бизнеса"
    },
    {
      name: "Kaspersky Cloud Security",
      icon: "☁️",
      description: "Облачная безопасность"
    },
    {
      name: "Kaspersky Free",
      icon: "🎁",
      description: "Бесплатный антивирус"
    }
  ],
  
  technologies: [
    {
      title: "Система предупреждения",
      description: "Обнаружение атак в реальном времени"
    },
    {
      title: "Машинное обучение",
      description: "AI для новых угроз"
    },
    {
      title: "Глобальная сеть",
      description: "500 000+ сенсоров по миру"
    }
  ]
});

onMounted(() => {
  document.body.classList.add('kaspersky-background');
});

onUnmounted(() => {
  document.body.classList.remove('kaspersky-background');
});

</script>

<template>
  <div class="kaspersky-page">
    <section class="main-section">
      <div class="main-cont">
        <h1 class="h1t">{{ Kaspersky.title }}</h1>
        <h2 class="subtt">{{ Kaspersky.subtitle }}</h2>
        <p class="desc">{{ Kaspersky.description }}</p>
        
        <div class="facts">
          <div class="facts-text">
            <span>Дата основания</span>
            <span>{{ Kaspersky.founded }}</span>
          </div>
          <div class="facts-text">
            <span>Сотрудники</span>
            <span>{{ Kaspersky.employees }}</span>
          </div>
          <div class="facts-text">
            <span>Страны присутствия</span>
            <span>{{ Kaspersky.countries }}</span>
          </div>
          <div class="facts-text">
            <span>Пользователи</span>
            <span>{{ Kaspersky.users }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="mis-section">
      <div class="found">
        <div>
          <img :src="Kaspersky.founderimg" class="imgf">
          <div class="found-name">{{ Kaspersky.founder }}</div>
          <div class="found-title">{{ Kaspersky.founderTitle }}</div>
        </div>
      </div>
      
      <div class="mis-card">
        <h3 class="h3c">Цель компании</h3>
        <p class="mis-text">{{ Kaspersky.mission }}</p>
      </div>
    </section>

    <section class="hist-section">
      <h2 class="h2h">История компании</h2>
      <div class="timeline">
        <div v-for="item in Kaspersky.history" :key="item.year" class="timeline-item">
          <div class="timeline-year">{{ item.year }}</div>
          <div class="timeline-event">{{ item.event }}</div>
        </div>
      </div>
    </section>

    <section class="products-section">
      <h2 class="h2pro">Основные продукты</h2>
      <div class="products-grid">
        <div v-for="product in Kaspersky.mainProducts" :key="product.name" class="product-card">
          <div class="product-logo">{{ product.icon }}</div>
          <h4 class="h4prod">{{ product.name }}</h4>
          <p class="pprod">{{ product.description }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
@import './Kasp.css';
</style>