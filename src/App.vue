<script setup>
import { ref, onMounted, onUnmounted, computed  } from "vue";
import { useRoute } from "vue-router";
import Header from "./components/header/header.vue";
import Yandex1 from "./components/logos/yandex1.png"
import Yandex2 from "./components/logos/yandex2.png"
import mail1 from "./components/logos/mail1.png"
import mail2 from "./components/logos/mail2.png"
import sber1 from "./components/logos/sber1.png"
import sber2 from "./components/logos/sber2.png"
import kasp1 from "./components/logos/kasp1.png"
import kasp2 from "./components/logos/kasp2.png"
import ozon1 from "./components/logos/ozon1.png"
import ozon2 from "./components/logos/ozon2.png"


const route = useRoute()

const topCompanies = ref([
  { 
    id: 1,
    idpic: "1️⃣",
    name: "Яндекс - Российский Google и больше",
    description: "Крупнейшая IT-компания России, развивающая многопрофильную экосистему: от поиска и навигации до беспилотных автомобилей и облачных технологий. Яндекс доминирует в рунете и активно инвестирует в AI-разработки.",
    logo1: Yandex1,
    logo2: Yandex2,
    founded: "1997",
    employees: "~18000",
    market: ["Поиск", "Такси", "Доставка", "Навигация", "Облачные сервисы", "AI"]
  },
  {
    id: 2,
    idpic: "2️⃣",
    name: "Mail.ru Group (Сейчас VK Group)",
    description: "Ведущая социально-развлекательная экосистема России, объединяющая социальные сети, игровые платформы и медиасервисы. ВКонтакте остается самой популярной соцсетью в РФ.",
    logo1: mail1,
    logo2: mail2,
    founded: "2006",
    employees: "~11000",
    market: ["Социальные сети", "Онлайн-игры", "Медиа", "Облачные технологии"]
  },
    {
    id: 3,
    idpic: "3️⃣",
    name: "Лаборатория Касперского",
    description: "Мировой лидер в области кибербезопасности с продукцией в 200+ странах. Компания известна передовыми исследованиями в области защиты от киберугроз и антивирусными технологиями.",
    logo1: kasp1,
    logo2: kasp2,
    founded: "1997",
    employees: "~4500",
    market: ["Кибербезопасность", "Антивирусное ПО", "Корпоративная защита"]
  },
    {
    id: 4,
    idpic: "4️⃣",
    name: "Сбер - Технологический гигант",
    description: "Крупнейший банк России, превратившийся в технологическую экосистему. Сбер активно развивает AI, облачные вычисления и цифровые сервисы, конкурируя с ведущими IT-компаниями.",
    logo1: sber1,
    logo2: sber2,
    founded: "1841 - банк, 2020 - IT-экосистема", 
    employees: "~150000",
    market: ["Банк", "AI", "Облачные сервисы", "Медиа", "Маркетплейс"]
  },
    {
    id: 5,
    name: "Ozon - Российский Amazon",
    idpic: "5️⃣",
    description: "Ведущий маркетплейс России с развитой логистической инфраструктурой. Ozon создал полноценную экосистему включая финансовые услуги и экспресс-доставку.",
    logo1: ozon1,
    logo2: ozon2,
    founded: "1998 - онлайн магазин, 2006 - маркетплейс",
    employees: "~30000",
    market: ["Электронная", "Коммерция", "Логистика", "Финтех"]
  },

]);

const goToComp = (companyId) => {
  const el = document.getElementById(`company-${companyId}`);
  if(el){
    el.scrollIntoView({behavior: 'smooth'})
  }
}

const goToTop5 = () => {
  const el = document.getElementById('top5');
  if(el){
    el.scrollIntoView({behavior: 'smooth'})
  }
}

onMounted(() => {
  document.body.classList.add('home-background');
  
});

onUnmounted(() => {
  document.body.classList.remove('home-background');
});

const showHeader = computed(() => {
  return !['SingIn', 'Registr'].includes(route.name)
})

const showMain = computed(() => {
  return !['SingIn', 'Registr'].includes(route.name)
})
</script>

<template>
  <Header v-if="showHeader"/>

  <main v-if="showMain" class="main-content">
    <section v-if="route.path === '/' " class="center-content">
      <section class="main-zagolovok">
        <h1 class="h1">🔥 ТОП-5 крупнейших российских IT-компаний: кто правит технологическим рынком?</h1>
      </section>

      <section class="oglav">
        <h class="spisok-title">Оглавление</h>
        <a href="#" @click.prevent="goToTop5" class="top5link"><span class="spanheadtext">🏆ТОП-5 Российских IT компаний</span></a>
        <ul class="oglav-spisok">
          <li v-for="company in topCompanies" class="item-spisok">
            <a href="#" @click.prevent="goToComp(company.id)" class="item-link">{{ company.idpic }} - {{ company.name }}</a>
          </li>
        </ul>
      </section>

      <section class = "zag-section">
        <h2 id="top5" class="h2">🏆Топ 5 Российский IT компаний</h2>
        <p class="main-text">Российские IT-компании стремительно развиваются, создавая инновации, конкурируя с мировыми гигантами и формируя будущее технологий. Давайте разберёмся, какие компании входят в ТОП-5 крупнейших технологических корпораций России, какие продукты они создают и чем интересна их история! 🚀</p>
      </section>

      <section class="spisok">
        <article v-for="company in topCompanies" :key="company.id" :id="`company-${company.id}`" class="comp-cards">
          <div class="cards-head">
            <h3 class="h3">{{ company.idpic }} {{ company.name }}</h3>
          </div>
          <div class = "divlogo"><img :src="company.logo1" :alt="`${company.name} логотип1`" class="logo"></div>
          <p class="disc-text">{{ company.description }}</p>
          <div>
            <p class="comp-found">Основана: {{ company.founded }}</p>
            <p class="comp-emp">Кол-во сотрудников: {{ company.employees }}</p>
          </div>
          <!-- <div class = "divlogo"><img :src="company.logo1" :alt="`${company.name} логотип1`" class="logo"></div> -->
          <div class="comp-market">
            <p>Основные направления:</p>
            <ul class="market-list">
              <li v-for="item in company.market" :key="item" class="market-item">
                {{ item }}
              </li>
            </ul>
          </div>
          <div class = "divlogo"><img :src="company.logo2" :alt="`${company.name} логотип2`" class="logo"></div>
        </article>
      </section>
    </section>

    <router-view v-if="route.path !== '/'"></router-view>
  </main>
  <router-view v-else></router-view>
</template>

<style>
@import './home.css'
</style>