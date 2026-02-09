<script setup>
import { reactive, onMounted, onUnmounted } from 'vue';

const SberInfo = reactive({
  title: "Сбер",
  subtitle: "Крупнейший технологический и финансовый холдинг России",
  description: "Российская транснациональная корпорация, финансовый конгломерат и технологическая компания, предоставляющая услуги в финансовом секторе, IT, электронной коммерции, образовании и медицине. Сбер трансформировался из традиционного банка в экосистему цифровых сервисов, используя искусственный интеллект и большие данные для создания персонализированных решений для клиентов.",
  founded: "1841 год (Сбербанк), 2020 год (Сбер как экосистема)",
  headquarters: "Москва, Россия",
  employees: "более 300 000 сотрудников",
  clients: "более 100 миллионов клиентов",
  regions: "83 региона России + 18 стран мира",
  ceo: "Герман Греф",
  ceoTitle: "Президент, Председатель Правления",

  keyStats: [
    {
      value: "№1",
      label: "крупнейший банк в Центральной и Восточной Европе",
      icon: "🏆"
    },
    {
      value: "26+ млн",
      label: "пользователей экосистемы Сбер",
      icon: "👥"
    },
    {
      value: "Top 3",
      label: "работодатель России по версии Forbes",
      icon: "💼"
    },
    {
      value: "60+",
      label: "IT-продуктов и сервисов в портфолио",
      icon: "🚀"
    }
  ],

  technologies: [
    {
      title: "Искусственный интеллект",
      description: "GigaChat, Kandinsky, Салют — собственные разработки",
      icon: "🤖",
      color: "#21A038"
    },
    {
      title: "Облачные технологии",
      description: "SberCloud — платформа для бизнеса и разработчиков",
      icon: "☁️",
      color: "#0066CC"
    },
    {
      title: "Кибербезопасность",
      description: "Собственные решения для защиты данных и транзакций",
      icon: "🔐",
      color: "#FF6B35"
    },
    {
      title: "Мобильная разработка",
      description: "Более 50 мобильных приложений в магазинах приложений",
      icon: "📱",
      color: "#FFD100"
    }
  ],
  
  productsTable: [
    {
      category: "Финансовые сервисы",
      products: [
        { 
          name: "СберБанк Онлайн", 
          users: "65 млн", 
          launch: 2009 
        },
        { 
          name: "СберСпасибо", 
          users: "45 млн", 
          launch: 2011 
        },
        { 
          name: "СберИнвест", 
          users: "5 млн", 
          launch: 2019 }
      ]
    },
    {
      category: "Цифровые сервисы",
      products: [
        { 
          name: "Okko", 
          users: "10 млн", 
          launch: 2014 
        },
        { 
          name: "СберЗвук",
          users: "12 млн", 
          launch: 2020 
        },
        { 
          name: "СберПрайм", 
          users: "8 млн", 
          launch: 2021 
        }
      ]
    },
    {
      category: "Облачные сервисы",
      products: [
        { 
          name: "SberCloud", 
          users: "50 тыс компаний", 
          launch: 2018 
        },
        { 
          name: "SberCI/CD", 
          users: "30 тыс команд", 
          launch: 2020 
        },
      ]
    },
    {
      category: "Искусственный интеллект",
      products: [
        { 
          name: "GigaChat", 
          users: "10 млн", 
          launch: 2023 
        },

        { 
          name: "Kandinsky", 
          users: "1 млн", 
          launch: 2022 
        }
      ]
    },
    {
      category: "Бизнес сервисы",
      products: [
        { 
          name: "СберКорус", 
          users: "100 тыс компаний", 
          launch: 2020 
        },
        { 
          name: "СберБизнес", 
          users: "2 млн предпринимателей", 
          launch: 2018 
        },
        { 
          name: "СберЛогистика", 
          users: "50 тыс компаний", 
          launch: 2021 
        }
      ]
    }
  ],
});

onMounted(() => {
  document.body.classList.add('sber-background');
});

onUnmounted(() => {
  document.body.classList.remove('sber-background');
});
</script>

<template>
  <div class="sber-page">
    <section class="sber-main">
      <h1>{{ SberInfo.title }}</h1>
      <h2>{{ SberInfo.subtitle }}</h2>
      <p class="sber-disc">{{ SberInfo.description }}</p>
    </section>

    <section class="techno-section">
      <h2>Технологии Сбера</h2>
      <div class="tech-grid">
        <div v-for="(tech, index) in SberInfo.technologies" :key="index" class="tech-card">
          <div class="tech-header">
            <div class="tech-icon">{{ tech.icon }}</div>
            <h3>{{ tech.title }}</h3>
          </div>
          <p class="tech-desc">{{ tech.description }}</p>
        </div>
      </div>
    </section>

    <section class="table-section">
      <div class="table-head">
        <h2>Продукты и сервисы экосистемы Сбер</h2>
      </div>
      <div>
        <table class="products-table">
          <thead>
            <tr>
              <th>Категория</th>
              <th>Продукт / Сервис</th>
              <th>Пользователи</th>
              <th>Запуск</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody v-for="category in SberInfo.productsTable" :key="category.category">
            <tr>
              <td colspan="5" class="category-header">
                {{ category.category }}
              </td>
            </tr>
            <tr v-for="(product, pIndex) in category.products" :key="pIndex" class="product-row">
              <td class="category-cell">
                {{ category.category }}
              </td>
              <td class="name-cell">
                <span>{{ product.name }}</span>
              </td>
              <td>
                <span class="user-count">{{ product.users }}</span>
              </td>
              <td class="launch-cell">{{ product.launch }}</td>
              <td>
                <span class="status-badge">Активен</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="update-info">
        Данные актуальны на декабрь 2025 года
      </div>
    </section>
  </div>
</template>

<style>
@import './Sber.css';
</style>