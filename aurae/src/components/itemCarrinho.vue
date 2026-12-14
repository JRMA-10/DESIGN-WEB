<script setup lang="ts">
import { computed } from 'vue'
import type { CatalogoItem } from '@/types/catalogos'

defineOptions({
  name: 'ItemCarrinho'
})

const props = defineProps<{
  item: CatalogoItem
}>()

const emit = defineEmits<{
  (e: 'realizar-compra', id: number): void // Ao realizar a compra, dispara o evento com o ID do produto para que o componente pai possa processar a compra
}>()

const precoFormatado = computed(() =>
  props.item.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
)
</script>

<template>
  <article class="item-carrinho">
    <div class="info-esquerda">
      <img :src="item.imagemURL" :alt="item.titulo" class="thumb" />

      <span class="titulo">{{ item.titulo }}</span>

      <span class="detalhe-secundario">
        Categoria: {{ item.categoria }} · Tam.: {{ item.tamanhos.join(', ') }}
      </span>

      <strong class="preco">{{ precoFormatado }}</strong>
    </div>

    <button
      type="button"
      class="btn-realizar-compra"
      @click="emit('realizar-compra', item.id)"
    >
      Realizar compra
    </button>
  </article>
</template>

<style scoped>
.item-carrinho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  background-color: #efefef;
  border-radius: 999px;
  padding: 10px 26px 10px 12px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.16);
  font-family: 'Montserrat', sans-serif;
}

.info-esquerda {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  min-width: 0;
}

.thumb {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  flex-shrink: 0;
}

.titulo {
  color: #1f1f1f;
  font-size: 0.9rem;
  font-weight: 500;
}

.detalhe-secundario {
  font-size: 0.72rem;
  color: #666666;
}

.preco {
  font-size: 0.9rem;
  font-weight: 700;
  color: #111111;
}

.btn-realizar-compra {
  flex-shrink: 0;
  background-color: transparent;
  color: #269918;
  border: 1.5px solid #269918;
  border-radius: 999px;
  padding: 7px 22px;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.btn-realizar-compra:hover {
  background-color: #269918;
  color: #ffffff;
}

@media (max-width: 820px) {
  .item-carrinho {
    border-radius: 24px;
    flex-direction: column;
    align-items: stretch;
    padding: 16px;
  }

  .info-esquerda {
    gap: 12px;
  }

  .btn-realizar-compra {
    width: 100%;
  }
}
</style>