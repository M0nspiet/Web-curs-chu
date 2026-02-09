<script setup>
import { ref, reactive, computed, onMounted, onBeforeMount, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted, watch, watchEffect } from 'vue';
import WarfaceIMG from "../Picturis/Warface.png"
import StalcraftIMG from "../Picturis/Stalcraft.png"
import ARC_RidersIMG from "../Picturis/ARC_Riders.png"
import MetroIMG from "../Picturis/Metro.png"

const VKinfo = reactive({
  title: "VK Group",
  subtitle: "Ведущая технологическая экосистема социальных и цифровых сервисов",
  description: "Российская технологическая холдинговая компания, владеющая крупнейшей социальной сетью в России и СНГ — ВКонтакте, а также развивающая экосистему цифровых сервисов, включая Почту Mail.ru, Одноклассники, Юла, Сферум, VK Музыку и VK Видео. Компания была основана в 2006 году и с тех пор превратилась в многопрофильный IT-холдинг, инвестирующий в образование, гейминг, e-commerce и облачные технологии. VK Group создает инфраструктуру для цифровой трансформации бизнеса и государства, развивает собственные дата-центры и платформу VK Cloud Solutions.",
  VKGames: "VK Gaming - крупнейшая игровая экосистема в России и СНГ. Игровое подразделение VK Group, объединяющее разработку, издание, дистрибуцию и киберспортивные активности. VK Gaming является оператором крупнейших игровых платформ в регионе, включая MY.GAMES (ранее Mail.Ru Games) — международный издатель и разработчик игр. Компания инвестирует в создание собственных игровых студий, приобретение перспективных разработчиков и развитие киберспортивной инфраструктуры. VK Gaming управляет более чем 20 студиями по всему миру и выпускает игры для PC, консолей и мобильных платформ.",
  popularGames:[
    {
      image: WarfaceIMG,
      title: "Warface",
      genre: "Экшен, Шутер",
      rating:"7,4",
      prise: "Бесплатно",
    },
    {
      image: StalcraftIMG,
      title: "Stalcraft:X",
      genre: "Экшен, MMORPG, Шутер",
      rating:"8,5",
      prise: "Бесплатно",
    },
    {
      image: MetroIMG,
      title: "Metro Exodus",
      genre: "Экшен",
      rating:"9,3",
      prise: "1 199 руб",
    },
    {
      image: ARC_RidersIMG,
      title: "ARC Riders",
      genre: "Экшен, Шутер, Выживание",
      rating:"4,4",
      prise: "от 3 199 руб",
    },
  ],
  stats: {
      players: "более 150 миллионов",
      games: "более 800",
      year: "30 мая 2019 года"
    },
  founded: "15 октября 1998 года",
  products: {
    "👥 Соц. сети":[
      {
        name: 'ВКонтакте',
        url : 'https://vk.com'
      },
      {
        name: 'Одноклассники',
        url : 'https://ok.ru/'
      },
    ],
    "🔧 Сервисы": [
      {
        name: 'VK видео',
        url : 'https://vkvideo.ru'
      },
      {
        name: 'VK Музыка',
        url : 'https://vk.com/vkmusic'
      },
      {
        name: 'VK Клипы',
        url : 'https://vkvideo.ru/clips'
      },
      {
        name: 'VK Звонки',
        url : 'https://calls.vk.com/'
      },
      {
        name: 'VK Мессенджер',
        url : 'https://web.vk.me/'
      },
      {
        name: 'Дзен',
        url : 'https://dzen.ru'
      },
      {
        name: 'Почта Mail.ru',
        url : 'https://mail.ru'
      },
      {
        name: 'Облако Mail.ru',
        url : 'https://cloud.mail.ru'
      }
    ],
    "🎓 Образовательные онлайн-платформы": [
      {
        name: 'Skillbox',
        url : 'https://skillbox.ru/'
      },
      {
        name: 'GeekBrains',
        url : 'https://gb.ru/'
      },
      {
        name: 'Учи.ру',
        url : 'https://uchi.ru/'
      },
    ]
  }
});

const categoriesArray = computed(() => {
  return Object.entries(VKinfo.products).map(([title, items]) => ({
    title,
    items
  }));
});

onMounted(() => {
  document.body.classList.add('VK-background');
});

onUnmounted(() => {
  document.body.classList.remove('VK-background');
});

</script>

<template>
  <div class="VK-page">
    <section>
      <h1 class="main-title">{{ VKinfo.title }}</h1>
      <h2 class="subtvk">{{ VKinfo.subtitle }}</h2>
      <p class="main-disc">{{ VKinfo.description }}</p>
      <div class="founded">
        Основана: {{ VKinfo.founded }}
      </div>
    </section>

    <section>
      <h2 class="VK-games-title">VK Gaming</h2>
      <p class="VK-games-disc">
        {{ VKinfo.VKGames }}
      </p>
      <div class="cards">
        <h3 class="h3cards">Популярные игры</h3>
        <div class="cards-grid">
          <div class="card-games" v-for="(game, index) in VKinfo.popularGames" :key="'game-' + index" :class="game-card">
            <div class="img-cont">
              <img  :src="game.image" class="img-game"/>
            </div>
            <div class="game-title">
              <h4 class="h4game">{{ game.title }}</h4>
            </div>
            <div class="game-content">
              <div class="game-genre">{{ game.genre }}</div>
              <div class="game-raiting">⭐ {{ game.rating }}</div>
            </div>
            <div class="prise-section">
              <div>{{ game.prise }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="stats">
        <h3 class="h3myg">Игровая платформа MyGames</h3>
        <div class="stat-text"> 
          <span>Игроков</span> 
          <span>{{ VKinfo.stats.players }}</span>
        </div>
        <div class="stat-text">
          <span>Игр</span>
          <span>{{ VKinfo.stats.games }}</span>
        </div>
        <div class="stat-text"> 
          <span>Дата создания платформы</span>
          <span>{{ VKinfo.stats.year }}</span>
        </div>
      </div>
    </section>

    <section class="VK-products">
        <h2 class="h2vkprod">Продукция</h2>
      <ul class="VK-ul1">
        <li v-for="category in categoriesArray" :key="category.title" class="VK-li1">
          <strong class="zag-cat">{{ category.title }}</strong>
          <ul class="VK-ul2">
            <li v-for="item in category.items" :key="item.name" class="VK-li2">
              <a :href="item.url" target="_blank" class="globlink">{{ item.name }} </a>
            </li>
          </ul>
        </li>
      </ul>
    </section>
  </div>
</template>

<style>
@import './VK_Group.css';
</style>