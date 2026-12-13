<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCatalogoStore } from '@/stores/useCatalogoStore'
import CardsVenda from '@/components/CardsVenda.vue'
import Onda from '@/assets/onda.svg'

defineOptions({
  name: 'CategoriaView'
})

const route = useRoute()
const catalogoStore = useCatalogoStore()
const { catalogos } = storeToRefs(catalogoStore)

const categoriaAtual = computed(() => {
  const param = route.params.categoria ?? route.meta.categoria ?? ''
  return decodeURIComponent(String(param))
})

const produtosDaCategoria = computed(() => {
  const alvo = categoriaAtual.value.trim().toLowerCase()
  if (!alvo || alvo === 'todos') {
    return catalogos.value
  }
  return catalogos.value.filter(
    (item) => item.categoria.toLowerCase() === alvo
  )
})

watch(
  categoriaAtual,
  () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
)
</script>

<template>
  <main class="categoria-view">
    <section class="vitrine">
      <img
        :src="Onda"
        alt=""
        aria-hidden="true"
        class="wave-bg"
      />

      <div v-if="produtosDaCategoria.length > 0" class="produtos-grid">
        <CardsVenda
          v-for="catalogo in produtosDaCategoria"
          :key="catalogo.id"
          :id="catalogo.id"
          :titulo="catalogo.titulo"
          :preco="catalogo.preco"
          :imagem="catalogo.imagemURL"
        />
      </div>

      <div v-else class="sem-produtos">
        <p>Nenhum produto encontrado para "{{ categoriaAtual }}".</p>
        <RouterLink to="/" class="btn-voltar">Voltar para a home</RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.categoria-view {
  min-height: 80vh;
  padding-top: 96px;
  background-color: #fafafa;
  font-family: 'Montserrat', sans-serif;
}

.vitrine {
  position: relative;
  width: 100%;
  padding: 40px 6% 90px;
  overflow: hidden;
}

.wave-bg {
  position: absolute;
  top: 48%;
  left: 0;
  width: 100%;
  height: auto;
  transform: translateY(-50%);
  z-index: 1;
  pointer-events: none;
  display: block;
}

.produtos-grid {
  position: relative;
  z-index: 2;
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 55px 45px;
}

.sem-produtos {
  position: relative;
  z-index: 2;
  max-width: 540px;
  margin: 48px auto;
  padding: 32px 24px;
  text-align: center;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

.btn-voltar {
  display: inline-block;
  margin-top: 16px;
  background-color: #e27a4d;
  color: #ffffff;
  text-decoration: none;
  padding: 10px 24px;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
}

@media (max-width: 1024px) {
  .produtos-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 28px;
  }
}

@media (max-width: 600px) {
  .categoria-view {
    padding-top: 82px;
  }

  .produtos-grid {
    grid-template-columns: 1fr;
  }
}
</style>