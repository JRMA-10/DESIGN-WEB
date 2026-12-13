<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogoStore } from '@/stores/useCatalogoStore'
import ProdutoDetalhe from '@/components/ProdutoDetalhe.vue'
import type { CatalogoItem, Tamanho } from '@/types/catalogos'

defineOptions({
  name: 'ProdutoView'
})

const route = useRoute()
const catalogoStore = useCatalogoStore()
const { catalogos } = storeToRefs(catalogoStore)

const produtoAtual = computed(() => {
  const idRota = Number(route.params.id)
  return catalogos.value.find((item) => item.id === idRota)
})

const adicionarAoCarrinho = ({ produto }: { produto: CatalogoItem; tamanho: Tamanho }) => {
  catalogoStore.adicionarAoCarrinho(produto.id)
}
</script>

<template>
  <main class="pagina-produto">
    <ProdutoDetalhe
      v-if="produtoAtual"
      :produto="produtoAtual"
      @adicionar-carrinho="adicionarAoCarrinho"
    />

    <div v-else class="nao-encontrado">
      <p>Produto não encontrado.</p>
      <RouterLink to="/">Voltar para a loja</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.pagina-produto {
  padding-top: 90px; /* evita que o header cubra o produto */
  min-height: 80vh;
  background-color: #ffffff;
}

.nao-encontrado {
  text-align: center;
  padding: 80px 20px;
  font-family: 'Montserrat', sans-serif;
}

/* Aplica o visual da imagem APENAS enquanto estiver na tela de produtos */
:deep(header) {
  top: 0;
  width: 100%;
  max-width: 100%;
  border-radius: 0;
  border: none;
  background-color: #22252a;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  padding: 0.7rem 3rem;
}

:deep(header nav ul li a) {
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
}

@media (max-width: 1024px) {
  :deep(header) {
    padding: 0.7rem 1.4rem;
  }
}

@media (max-width: 600px) {
  .pagina-produto {
    padding-top: 78px;
  }

  :deep(header) {
    padding: 0.65rem 1.1rem;
  }
}
</style>