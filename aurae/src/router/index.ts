import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import ProdutoView from '@/views/ProdutoView.vue'
import CategoriaView from '@/views/CategoriaView.vue'
import PerfilView from '@/views/PerfilView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView
    },
    {
      path: '/carrinho',
      name: 'Carrinho',
      component: CarrinhoView
    },
    {
      path: '/produto/:id',
      name: 'produto',
      component: ProdutoView
    },
    {
      path: '/categoria/:categoria',
      name: 'categoria',
      component: CategoriaView
    },
    {
      path: '/homens',
      name: 'Homens',
      component: CategoriaView,
      meta: { categoria: 'Homens' }
    },
    {
      path: '/mulheres',
      name: 'Mulheres',
      component: CategoriaView,
      meta: { categoria: 'Mulheres' }
    },
    {
      path: '/infantil',
      name: 'Infantil',
      component: CategoriaView,
      meta: { categoria: 'Infantil' }
    },
    {
      path: '/esportes',
      name: 'Esportes',
      component: CategoriaView,
      meta: { categoria: 'Esportes' }
    },
    {
      path: '/lancamentos',
      name: 'Lancamentos',
      component: CategoriaView,
      meta: { categoria: 'Lançamentos' }
    },
    {
      path: '/black-friday',
      name: 'BlackFriday',
      component: CategoriaView,
      meta: { categoria: 'Black Friday' }
    }, 
    {
      path: '/perfil',
      name: 'Perfil',
      component: PerfilView
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router