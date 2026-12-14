<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { CatalogoItem, Tamanho } from '@/types/catalogos'

defineOptions({
  name: 'ProdutoDetalhe'
})

const props = defineProps<{
  produto: CatalogoItem
}>()

const emit = defineEmits<{
  (e: 'adicionar-carrinho', payload: { produto: CatalogoItem; tamanho: Tamanho }): void // Dispara o evento com os dados do produto e o tamanho selecionado
}>()

const tamanhoSelecionado = ref<Tamanho | null>(props.produto.tamanhos[0] ?? null)
const favoritado = ref(false)
const descricaoExpandida = ref(false)
const slideAtual = ref(0)
const touchStartX = ref<number | null>(null)

const slides = computed(() => {
  const base =
    Array.isArray(props.produto.imagens) && props.produto.imagens.length > 0
      ? props.produto.imagens.filter(Boolean)
      : [props.produto.imagemURL].filter(Boolean)

  // Garante sempre 3 slides para o carrossel exibir setas e bolinhas
  const tresSlides = [...base]
  while (tresSlides.length < 3 && tresSlides.length > 0) {
    tresSlides.push(tresSlides[tresSlides.length - 1]!)
  }

  return tresSlides.map((url, idx) => ({
    url,
    alt: `${props.produto.titulo} - Foto ${idx + 1}`
  }))
})

const irParaSlide = (index: number) => {
  const total = slides.value.length
  if (total <= 1) {
    slideAtual.value = 0
    return
  }
  slideAtual.value = ((index % total) + total) % total
}

const proximoSlide = () => {
  irParaSlide(slideAtual.value + 1)
}

const slideAnterior = () => {
  irParaSlide(slideAtual.value - 1)
}

const aoIniciarToque = (e: TouchEvent) => {
  touchStartX.value = e.touches[0]?.clientX ?? null
}

const aoFinalizarToque = (e: TouchEvent) => {
  if (touchStartX.value === null) return
  const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX.value
  const diferenca = touchStartX.value - touchEndX

  if (Math.abs(diferenca) > 40) {
    if (diferenca > 0) proximoSlide()
    else slideAnterior()
  }

  touchStartX.value = null
}

watch(
  () => props.produto.id,
  () => {
    slideAtual.value = 0
    descricaoExpandida.value = false
    tamanhoSelecionado.value = props.produto.tamanhos[0] ?? null
  }
)

const precoFormatado = computed(() =>
  props.produto.preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
)

const compartilharProduto = async () => {
  if (navigator.share) {
    await navigator.share({
      title: props.produto.titulo,
      text: props.produto.descricao,
      url: window.location.href
    })
  } else {
    await navigator.clipboard.writeText(window.location.href)
    alert('Link do produto copiado!')
  }
}

const handleAdicionar = () => {
  if (!tamanhoSelecionado.value) {
    alert('Selecione um tamanho antes de adicionar ao carrinho.')
    return
  }

  emit('adicionar-carrinho', {
    produto: props.produto,
    tamanho: tamanhoSelecionado.value
  })
}
</script>

<template>
  <section class="produto-detalhe">
    <!-- Coluna Esquerda: Carrossel de Imagens -->
    <div class="galeria">
      <div
        class="imagem-container"
        @touchstart="aoIniciarToque"
        @touchend="aoFinalizarToque"
      >
        <div
          class="carrossel-trilho"
          :style="{ transform: `translate3d(-${slideAtual * 100}%, 0, 0)` }"
        >
          <div
            v-for="(slide, index) in slides"
            :key="`${slide.url}-${index}`"
            class="carrossel-slide"
          >
            <img :src="slide.url" :alt="slide.alt" />
          </div>
        </div>

        <button
          v-if="slides.length > 1"
          type="button"
          class="seta seta-esq"
          aria-label="Imagem anterior"
          @click.stop="slideAnterior"
        >
          ‹
        </button>

        <button
          v-if="slides.length > 1"
          type="button"
          class="seta seta-dir"
          aria-label="Próxima imagem"
          @click.stop="proximoSlide"
        >
          ›
        </button>

        <div v-if="slides.length > 1" class="indicadores">
          <button
            v-for="(_, index) in slides"
            :key="index"
            type="button"
            class="dot"
            :class="{ ativo: slideAtual === index }"
            :aria-label="`Imagem ${index + 1}`"
            @click.stop="irParaSlide(index)"
          ></button>
        </div>
      </div>
    </div>

    <!-- Coluna Direita: Informações -->
    <div class="info">
      <div class="cabecalho-item">
        <h1>{{ produto.titulo }}</h1>

        <div class="acoes-topo">
          <button
            type="button"
            class="icon-btn"
            :class="{ favoritado }"
            aria-label="Favoritar"
            @click="favoritado = !favoritado"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" :fill="favoritado ? '#e27a4d' : 'none'" stroke="currentColor" stroke-width="1.8">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <button
            type="button"
            class="icon-btn"
            aria-label="Compartilhar"
            @click="compartilharProduto"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
        </div>
      </div>

      <p class="preco">{{ precoFormatado }}</p>
      <p class="subtitulo">Categoria: {{ produto.categoria }}</p>

      <!-- Seletor de Tamanhos -->
      <div class="tamanhos-bloco">
        <span class="label-tamanhos">Tamanhos:</span>
        <div class="tamanhos-lista">
          <button
            v-for="tam in produto.tamanhos"
            :key="tam"
            type="button"
            class="tamanho-btn"
            :class="{ selecionado: tamanhoSelecionado === tam }"
            @click="tamanhoSelecionado = tam"
          >
            {{ tam }}
          </button>
        </div>
      </div>

      <!-- Botão Adicionar ao Carrinho -->
      <button type="button" class="btn-carrinho" @click="handleAdicionar">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <span>{{ produto.carrinho ? 'Adicionado ao carrinho' : 'Adicionar ao carrinho' }}</span>
      </button>

      <!-- Descrição com Ler mais... -->
      <div class="descricao-bloco">
        <h2>Descrição</h2>
        <div class="descricao-texto" :class="{ recolhida: !descricaoExpandida }">
          <p>{{ produto.descricao }}</p>
        </div>
        <button
          type="button"
          class="btn-ler-mais"
          @click="descricaoExpandida = !descricaoExpandida"
        >
          {{ descricaoExpandida ? 'Ler menos' : 'Ler mais...' }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.produto-detalhe {
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 6%;
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 72px;
  align-items: start;
  font-family: 'Montserrat', sans-serif;
  color: #1f1f1f;
}

/* --- COLUNA ESQUERDA (CARROSSEL) --- */
.galeria {
  display: flex;
  justify-content: center;
  width: 100%;
}

.imagem-container {
  position: relative;
  width: 100%;
  max-width: 390px;
  aspect-ratio: 3 / 4.2;
  border-radius: 20px;
  overflow: hidden;
  background-color: #eaeaea;
}

.carrossel-trilho {
  position: relative;
  z-index: 1;
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.35s ease;
  will-change: transform;
}

.carrossel-slide {
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
}

.carrossel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.seta {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  color: #1f1f1f;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 1;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.seta:hover {
  background-color: #ffffff;
  transform: translateY(-50%) scale(1.06);
}

.seta-esq {
  left: 12px;
}

.seta-dir {
  right: 12px;
}

.indicadores {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  gap: 12px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  cursor: pointer;
  padding: 0;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.dot.ativo {
  background-color: #DA7048;
  transform: scale(1.15);
}

/* --- COLUNA DIREITA --- */
.info {
  padding-top: 24px;
  display: flex;
  flex-direction: column;
}

.cabecalho-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.cabecalho-item h1 {
  font-size: 1.05rem;
  font-weight: 500;
  color: #1f1f1f;
  margin: 0;
}

.acoes-topo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: #1f1f1f;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;
}

.icon-btn:hover {
  transform: scale(1.1);
}

.preco {
  font-size: 1.35rem;
  font-weight: 800;
  color: #000000;
  margin: 10px 0 8px;
}

.subtitulo {
  font-size: 0.9rem;
  color: #444444;
  margin: 0 0 22px;
}

/* Tamanhos */
.tamanhos-bloco {
  margin-bottom: 34px;
}

.label-tamanhos {
  display: block;
  font-size: 0.95rem;
  color: #1f1f1f;
  margin-bottom: 14px;
}

.tamanhos-lista {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.tamanho-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1.5px solid #222222;
  background-color: #ffffff;
  color: #1f1f1f;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.tamanho-btn:hover {
  border-color: #77d353;
}

.tamanho-btn.selecionado {
  background-color: #1f1f1f;
  color: #ffffff;
  border-color: #1f1f1f;
}

/* Botão Carrinho */
.btn-carrinho {
  width: 100%;
  max-width: 240px;
  background-color: #6fd943;
  color: #111111;
  border: none;
  border-radius: 6px;
  padding: 11px 18px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 42px;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-carrinho:hover {
  background-color: #5ec734;
  transform: translateY(-1px);
}

/* Descrição */
.descricao-bloco h2 {
  font-size: 0.95rem;
  font-weight: 500;
  color: #1f1f1f;
  margin: 0 0 10px;
}

.descricao-texto {
  position: relative;
  font-size: 0.78rem;
  line-height: 1.5;
  color: #666666;
  max-width: 440px;
}

.descricao-texto.recolhida {
  max-height: 76px;
  overflow: hidden;
}

.descricao-texto.recolhida::after {
  content: '';
  position: absolute;
  inset: auto 0 0 0;
  height: 36px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0), #ffffff);
  pointer-events: none;
}

.btn-ler-mais {
  margin-top: 8px;
  background: transparent;
  border: none;
  padding: 0;
  font-size: 0.8rem;
  font-weight: 500;
  color: #1f1f1f;
  cursor: pointer;
}

.btn-ler-mais:hover {
  text-decoration: underline;
}

/* Responsividade */
@media (max-width: 820px) {
  .produto-detalhe {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .info {
    padding-top: 0;
  }

  .btn-carrinho {
    max-width: 100%;
  }
}
</style>