import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import ProdutoView from '@/views/ProdutoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/", 
      name: "Home", 
      component: HomeView
    }, 
    {
      path: "/carrinho", 
      name: "Carrinho", 
      component: CarrinhoView
    }, 
    {
      path: "/produto", 
      name: "Produto", 
      component: ProdutoView
    }
  ],
})

export default router
