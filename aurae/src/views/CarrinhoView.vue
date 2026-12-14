<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCatalogoStore } from '@/stores/useCatalogoStore'
import ItemCarrinho from '@/components/itemCarrinho.vue'

defineOptions({
  name: 'CarrinhoView'
})

const catalogoStore = useCatalogoStore()
const { itensCarrinho } = storeToRefs(catalogoStore)
const { removerDoCarrinho } = catalogoStore

const realizarCompra = (idProduto: number) => {
  const item = itensCarrinho.value.find((p) => p.id === idProduto)
  if (item) {
    alert(`Compra realizada para: ${item.titulo}!`)
    removerDoCarrinho(idProduto)
  }
}
</script>

<template>
  <main class="carrinho-view">
    <section v-if="itensCarrinho.length > 0" class="lista-carrinho">
      <ItemCarrinho
        v-for="item in itensCarrinho"
        :key="item.id"
        :item="item"
        @realizar-compra="realizarCompra"
      />
    </section>

    <section v-else class="carrinho-vazio">
      <p>O seu carrinho está vazio.</p>
      <RouterLink to="/" class="link-voltar">Ver produtos</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.carrinho-view {
  min-height: 75vh;
  padding: 104px 5% 64px;
  background-color: #ffffff;
  font-family: 'Montserrat', sans-serif;
}

.lista-carrinho {
  max-width: 1320px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.carrinho-vazio {
  max-width: 600px;
  margin: 40px auto;
  text-align: center;
  color: #444444;
}

.link-voltar {
  display: inline-block;
  margin-top: 14px;
  color: #269918;
  font-weight: 600;
  text-decoration: none;
}

.link-voltar:hover {
  text-decoration: underline;
}
</style>