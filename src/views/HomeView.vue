<script setup>
import { ref } from "vue";
import { storeToRefs } from "pinia";
import { useCatalogoStore } from "@/stores/useCatalogoStore";
import CardsVenda from "../components/CardsVenda.vue";
import Onda from '@/assets/onda.svg'

defineOptions({
  name: "HomeView",
});

const catalogoStore = useCatalogoStore();
const { catalogos, itensCarrinho, totalItensCarrinho } = storeToRefs(catalogoStore);
const { adicionarAoCarrinho } = catalogoStore;

const vitrineRef = ref(null);

const irParaCatalogo = () => {
  vitrineRef.value?.scrollIntoView({ behavior: "smooth" });
};
</script>

<template>
  <main class="home">
    <section class="hero">
      <img src="../assets/imagem_inicial.svg" alt="Banner" class="hero-bg" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>O QUE VOCÊ SENTE, VOCÊ VESTE.</h1>
        <p>Cortes minimalistas e tecidos naturais que traduzem a sua essência.</p>
        <button type="button" class="btn-catalogo" @click="irParaCatalogo">
          Conheça nosso catálogo
        </button>
      </div>
    </section>

    <!-- Vitrine de Produtos -->
    <section id="vitrine" ref="vitrineRef" class="vitrine">
      <!-- Faixa laranja ondulada no fundo -->
      <img
        :src="Onda"
        alt=""
        aria-hidden="true"
        class="wave-bg"
    />

      <div class="produtos-grid">
        <CardsVenda
          v-for="catalogo in catalogos"
          :key="catalogo.id"
          :id="catalogo.id"
          :titulo="catalogo.titulo"
          :preco="catalogo.preco"
          :imagem="catalogo.imagemURL"
          :no-carrinho="catalogo.carrinho"
          @adicionar-carrinho="adicionarAoCarrinho"
        />
      </div>
    </section>
  </main>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

.home {
  width: 100%;
  background-color: #fafafa;
}

/* --- HERO / BANNER --- */
.hero {
  position: relative;
  width: 100%;
  height: 800px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  z-index: 1;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(25, 25, 25, 0.72) 0%,
    rgba(25, 25, 25, 0.3) 55%,
    rgba(0, 0, 0, 0.1) 100%
  );
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  max-width: 520px;
  margin-left: 6%;
  color: #ffffff;
}

.hero-content h1 {
  font-size: 1.55rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 14px;
  text-transform: uppercase;
}

.hero-content p {
  font-size: 1.15rem;
  line-height: 1.45;
  color: #e6e6e6;
  margin-bottom: 28px;
  max-width: 390px;
}

.btn-catalogo {
  background-color: #e27a4d;
  color: #ffffff;
  border: none;
  padding: 14px 32px;
  border-radius: 50px;
  font-size: 1.05rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.25s ease, transform 0.2s ease;
}

.btn-catalogo:hover {
  background-color: #cf693c;
  transform: translateY(-2px);
}

/* --- VITRINE --- */
.vitrine {
  position: relative;
  width: 100%;
  padding: 70px 6% 90px;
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

/* --- RESPONSIVIDADE --- */
@media (max-width: 1024px) {
  .produtos-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 28px;
  }
}

@media (max-width: 600px) {
  .hero {
    height: 440px;
  }

  .hero-content h1 {
    font-size: 1.25rem;
  }

  .hero-content p {
    font-size: 1rem;
  }

  .produtos-grid {
    grid-template-columns: 1fr;
  }
}
</style>