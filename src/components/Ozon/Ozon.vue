<script setup>
import { reactive, onMounted, onUnmounted } from 'vue';
import ozon_card1 from '../Picturis/ozon_card1.png'
import ozon_card2 from '../Picturis/ozon_card2.png'
import ozon_card3 from '../Picturis/ozon_card3.png'
import ozon_card4 from '../Picturis/ozon_card4.png'

const OzonInfo = reactive({
  title: "Ozon",
  subtitle: "Цифровая платформа объединяющая людей",
  description: "Цифровая посредническая платформа, один из крупнейших онлайн-ретейлеров в России. Ozon представляет собой маркетплейс, или e-commerce платформу, где продавать свою продукцию могут как международные поставщики, так и местные производители. Компания использует технологии и инновации в логистике и для отслеживания заказов",
  founded: "18 июля 1968 года",

  ocards: [
    {
      img: ozon_card1,
      ctit: "Маркетплейс, ставший частью жизни миллионов",
      users: "63 млн",
      userstext: "активных покупателей",
      products: "370 млн",
      prodtext: "товаров на витрине",
      order: "6 млн",
      ordtext: "заказов каждый день"
    },
    {
      img: ozon_card2,
      ctit: "Платформа для развития бизнеса",
      users: "650 тыс",
      userstext: "продавцов и владельцев ПВЗ",
      products: "8 из 10",
      prodtext: "партнёров - представители малого и среднего бизнеса",
      order: "90%",
      ordtext: "оборота маркетплейса формируют предпринематели"
    },
    {
      img: ozon_card3,
      ctit: "Одна из крупнейший логистических систем в стране",
      users: "4 млн м²",
      userstext: "складской инфраструктуры",
      products: "более 200",
      prodtext: "логистических объектов",
      order: "более 78 тыс",
      ordtext: "пунктов выдачи заказов"
    },
    {
      img: ozon_card4,
      ctit: "Лидер IT отрасли",
      users: "79,3 млн",
      userstext: "человек ежемесячно пользуются цифровыми продуктами Ozon",
      products: "7 тыс",
      prodtext: "микросервисов - для покупателей, продавцов, логистики и операций",
      order: "7,5 тыс",
      ordtext: "IT - специалистов создают програмное и аппаратное обеспечение"
    }
  ],

  ratings: [
    {
      rank: "Топ-2",
      title: "Рейтинг самых дорогих компаний Рунета",
      organization: "Forbes",
      year: "2025",
    },
    {
      rank: "Топ-2",
      title: "Самая популярная франшиза",
      organization: "Forbes",
      year: "2025",
    },
    {
      rank: "Топ-1",
      title: "Реестр доверенных онлайн-площадок",
      organization: "Минпромторг, Россичество, Росаккредитация и ЦРПТ",
      year: "2024",
    },
    {
      rank: "Топ-2",
      title: "Крупнейшая e-com платформа по обороту",
      organization: "Data insight",
      year: "2024",
    },
    {
      rank: "Топ-2",
      title: "Лучшие работодатели России - золото, Forbes",
      organization: "Forbes",
      year: "2024",
    },
    {
      rank: "Топ-1",
      title: "Лидер доверия среди маркетплейсов",
      organization: "Росаккредитация и Россичество",
      year: "2023",
    },
    {
      rank: "Топ-2",
      title: "Лучшая репутация среди российских компаний",
      organization: "«Институт репутации»",
      year: "2023",
    },
    {
      rank: "Топ-1",
      title: "Рейтинг IT-брендов работодателей (E-com)",
      organization: "Хабр",
      year: "2023",
    }
  ]
});

onMounted(() => {
  document.body.classList.add('ozon-background');
});

onUnmounted(() => {
  document.body.classList.remove('ozon-background');
});

</script>

<template>
  <div>
    <section class="ozon-main">
      <h1>{{ OzonInfo.title }}</h1>
      <h2>{{ OzonInfo.subtitle }}</h2>
      <p>{{ OzonInfo.description }}</p>
      <div class="ozon-founded">
        Основана: {{ OzonInfo.founded }}
      </div>
    </section>

    <section>
      <h2  class="ozh2zag">Ozon сeгодня - это</h2>
      <div class="info-cards">
        <div class="ocard-grid" v-for="(ozoncards, index) in OzonInfo.ocards" :key="'ozoncards-' + index" >
          <div class="img-oz-card">
            <img :src="ozoncards.img">
          </div>
          <div class="ozcard-title">
            <h3>{{ ozoncards.ctit }}</h3>
          </div>
          <div class="block-info">
            <div class="block-info-text">
              <h4 class="cards-ozon-zag">{{ ozoncards.users }}</h4>
              <span>{{ ozoncards.userstext }}</span>
            </div>
            <div class="block-info-text">
              <h4 class="cards-ozon-zag">{{ ozoncards.products }}</h4>
              <span>{{ ozoncards.prodtext }}</span>
            </div>
            <div class="block-info-text">
              <h4 class="cards-ozon-zag">{{ ozoncards.order }}</h4>
              <span>{{ ozoncards.ordtext }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <h2 class="ozon-h2tr">Рейтинги и премии</h2>
      <div class="ratings-grid">
        <div v-for="(rating, index) in OzonInfo.ratings" :key="index" class="rating-card">
          <div class="rating-rank">
            {{ rating.rank }}
          </div>
          <div class="rating-content">
            <h3>
              {{ rating.title }}
            </h3>
            <div class="rating-meta">
              <div class="rating-org">{{ rating.organization }}</div>
              <div class="rating-year">{{ rating.year }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style>
@import './Ozon.css';
</style>