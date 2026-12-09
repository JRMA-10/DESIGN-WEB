<template>
  <main class="home">
    <section class="hero">
      <img src="../assets/imagem_inicial.svg" alt="Banner" class="hero-bg" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>O QUE VOCÊ SENTE, VOCÊ VESTE.</h1>
        <p>Cortes minimalistas e tecidos naturais que traduzem a sua essência.</p>
        <button class="btn-catalogo">Conheça nosso catálogo</button>
      </div>
    </section>

    <!-- Vitrine de Produtos -->
    <section class="vitrine">
      <!-- Faixa laranja ondulada no fundo -->
      <svg class="wave-bg" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="#e27a4d"
          d="M0,40 C480,140 960,120 1440,50 L1440,260 C960,210 480,220 0,290 Z"
        ></path>
      </svg>

      <div class="produtos-grid">
        <CardsVenda v-for="item in 8" :key="item" />
      </div>
    </section>
  </main>
</template>

<script>
import CardsVenda from "../components/CardsVenda.vue";

export default {
  name: "HomeView",
  components: {
    CardsVenda,
  },
};
</script>

<!-- Reset global para remover as margens brancas do body/html -->
<style>
html,
body,
#app {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow-x: hidden;
}
</style>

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
  height: 280px;
  transform: translateY(-50%);
  z-index: 1;
  pointer-events: none;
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