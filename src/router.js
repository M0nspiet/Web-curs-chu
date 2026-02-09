import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'
import SingIn from '@/components/SingIn/SingIn.vue'
import Registr from '@/components/Registration/Registration.vue'
import Yandex from '@/components/Yandex/Yandex.vue'
import Ozon from '@/components/Ozon/Ozon.vue'
import Kasp from '@/components/Kasp/Kasp.vue'
import VK from '@/components/VK_Group/VK_Group.vue'
import Sber from '@/components/Sber/Sber.vue'

const routes = [
  {
    path: '/', 
    name: 'App',
    component: App
  },
  {
    path: '/singin',
    name: 'SingIn',
    component: SingIn
  },
  {
    path: '/Registr',
    name: 'Registr',
    component: Registr
  },
  {
    path: '/yandex',
    name: 'Yandex',
    component: Yandex
  },
  {
    path: '/Ozon',
    name: 'Ozon',
    component: Ozon
  },
  {
    path: '/Kasp',
    name: 'Kasp',
    component: Kasp
  },
  {
    path: '/VK',
    name: 'VK',
    component: VK
  },
  {
    path: '/Sber',
    name: 'Sber',
    component: Sber
  },
]

const router = createRouter({
  history: createWebHistory(process.env.NODE_ENV === 'production' 
    ? '/<repository-name>/' 
    : '/'),
  routes
})

export default router