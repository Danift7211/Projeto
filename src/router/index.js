import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AgendarView from '../views/Agendar.vue'
import QuemSomosView from '../views/QuemSomos.vue'
import LocalizacaoView from '../views/Localizacao.vue'
import ContatoView from '../views/ContatoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/agendar', name: 'Agendar', component: AgendarView },
    { path: '/quem-somos', name: 'QuemSomos', component: QuemSomosView },
    { path: '/localizacao', name: 'Localizacao', component: LocalizacaoView },
    { path: '/contato', name: 'Contato', component: ContatoView },
  ]
})

export default router
