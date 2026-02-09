<script setup>
import { reactive, onMounted, onUnmounted } from 'vue';
import yandex_braz from '../Picturis/yandex_braz.png'
import yandex_market from '../Picturis/yandex_market.png'
import yandex_pogoda from '../Picturis/yandex_pogoda.png'
import yandex_news from '../Picturis/yandex_news.png'

const Yandex = reactive({
  title: "Яндекс",
  subtitle: "Крупнейшая технологическая компания России",
  description: "Российская транснациональная компания, предоставляющая интернет-сервисы и онлайн-рекламу. Яндекс был основан в 1997 году как поисковая система, но сегодня представляет собой экосистему из более чем 100 сервисов, включая Яндекс.Такси, Яндекс.Еда, Яндекс.Маркет, Яндекс.Музыка и многие другие. Компания развивает технологии искусственного интеллекта, машинного обучения и нейронных сетей, создавая интеллектуальные помощники и облачные решения. Яндекс обслуживает более 80 миллионов пользователей ежемесячно и является одним из мировых лидеров в области технологий геолокации и картографии.",
  founded: "23 сентября 1997 года",
  employees: "~18000 сотрудников",
  revenue: "более 500 млрд рублей годовой выручки",
  products:[
    {
      name: "Яндекс.Поиск",
      description: "Крупнейшая поисковая система в России",
      icon: "🔍",
      url: "https://yandex.ru",
      iframeSrc: yandex_braz,
      disableScript: false
    },
    {
      name: "Яндекс.Карты",
      description: "Подробные карты с пробками и навигацией",
      icon: "🗺️",
      url: "https://yandex.ru/maps",
      iframeSrc: "https://yandex.ru/map-widget/v1/?ll=37.930473%2C59.120345&mode=search&oid=134518920569&ol=biz&z=16.73",
      disableScript: false
    },
    {
      name: "Яндекс.Маркет",
      description: "Маркетплейс с миллионами товаров",
      icon: "🛒",
      url: "https://market.yandex.ru",
      iframeSrc: yandex_market,
      disableScript: false
    },
    {
      name: "Яндекс.Погода",
      description: "Точный прогноз погоды с картами",
      icon: "🌤️",
      url: "https://yandex.ru/pogoda",
      iframeSrc: yandex_pogoda,
      disableScript: false
    },
    {
      name: "Яндекс.Новости",
      description: "Агрегатор новостей со всей России",
      icon: "📰",
      url: "https://news.yandex.ru",
      iframeSrc: yandex_news,
      disableScript: false
    },
    {
      name: "Яндекс.Работа",
      description: "Поиск работы и сотрудников",
      icon: "💼",
      url: "https://yandex.ru/jobs",
      iframeSrc: "https://yandex.ru/jobs",
      disableScript: true
    }
  ],
  achievements: [
    "🥇Лидер поискового рынка России",
    "🌐Сервисы доступны в 10+ странах",
    "💯Более 100 млн активных пользователей ежедневно"
  ]

});

onMounted(() => {
  document.body.classList.add('yandex-background');
});

onUnmounted(() => {
  document.body.classList.remove('yandex-background');
});

</script>

<template>
  <div class="yandex-page">
    <section class="main-section">
      <h1 class="hy">{{ Yandex.title }}</h1>
      <h2 class="subtty">{{ Yandex.subtitle }}</h2>
      <div class="main-texty">
        <p>{{ Yandex.description }}</p>
      </div>
      
      <div class="main-div-stat">
        <div class="main-div-stat-text">
          <span>Дата основания </span>
          <span>{{ Yandex.founded }}</span>
        </div>
        <div class="main-div-stat-text">
          <span>Рабочие места </span>
          <span>{{ Yandex.employees }}</span>
        </div class="main-div-stat-text">
        <div class="main-div-stat-text">
          <span>Выручка компании </span>
          <span>{{ Yandex.revenue }}</span>
        </div>
      </div>
    </section>
    
    <section class="achiv-sect">
      <h2>🏆 Ключевые достижения</h2>
      <ul class="achiv-list">
        <li v-for="(achievement, index) in Yandex.achievements" :key="index" class="achiv-item">
          {{ achievement }}
        </li>
      </ul>
    </section>

    <section class="products-section">
      <h2>🚀 Популярные продукты и сервисы</h2>
      <div class="products-grid">
        <div v-for="product in Yandex.products" :key="product.name" class="product-frame-card">
          <div class="frame-header">
            <span class="product-icon">{{ product.icon }}</span>
            <h3 class="product-name">{{ product.name }}</h3>
            <a :href="product.url" target="_blank" class="external-link">🌐</a>
          </div>
          <p class="product-description">{{ product.description }}</p>

          <div class="iframe-cont"> 
            <iframe 
              v-if="product.disableScript" 
              :src="product.iframeSrc" 
              :title="product.name"class="iframe-site"
              sandbox="allow-script"
              >
            </iframe>
             <iframe 
              v-else
              :src="product.iframeSrc" 
              :title="product.name"class="iframe-site"
              >
            </iframe>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
@import './Yandex.css';
</style>