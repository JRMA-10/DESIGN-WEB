<script setup lang="ts">
import { ref } from 'vue'

defineOptions({
  name: 'Header'
})

const menuAberto = ref(false)

const navegacao = ref([
  { nome: 'Lançamentos', link: '/lancamentos' },
  { nome: 'Homens', link: '/homens' },
  { nome: 'Mulheres', link: '/mulheres' },
  { nome: 'Infantil', link: '/infantil' },
  { nome: 'Esportes', link: '/esportes' },
  { nome: 'Black Friday', link: '/black-friday' }
])

function alternarMenu() {
  menuAberto.value = !menuAberto.value
}

function fecharMenu() {
  menuAberto.value = false
}
</script>

<template>
  <header>
    <h1>
      <RouterLink to="/" @click="fecharMenu">
        <img src="../assets/aurae_logo.svg" alt="Logo" />
      </RouterLink>
    </h1>

    <!-- Menu de navegação (Desktop e Dropdown Mobile) -->
    <nav :class="{ aberto: menuAberto }">
      <!-- Busca dentro do menu apenas para telas bem pequenas (celular) -->
      <div class="busca-mobile">
        <input type="text" placeholder="🔎︎ Buscar" />
      </div>

      <ul>
        <li v-for="nav in navegacao" :key="nav.nome">
          <RouterLink :to="nav.link" @click="fecharMenu">{{ nav.nome }}</RouterLink>
        </li>
      </ul>
    </nav>

    <div class="acoes-direita">
      <div id="busca">
        <input class="busca-desktop" type="text" placeholder="🔎︎ Buscar" />

        <!--<RouterLink to="/favoritos" class="btn-icone" aria-label="Favoritos" @click="fecharMenu">
          <img src="../assets/coracao.svg" alt="Coração" />
        </RouterLink>-->

        <RouterLink to="/carrinho" class="btn-icone" aria-label="Carrinho" @click="fecharMenu">
          <img src="../assets/carrinho.svg" alt="Carrinho" />
        </RouterLink>

        <RouterLink to="/perfil" class="btn-icone" aria-label="Perfil" @click="fecharMenu">
          <img src="../assets/perfil.svg" alt="Perfil" />
        </RouterLink>
      </div>

      <!-- Botão Menu Sanduíche -->
      <button
        type="button"
        class="menu-sanduiche"
        :class="{ ativo: menuAberto }"
        @click="alternarMenu"
        aria-label="Abrir menu"
        :aria-expanded="menuAberto"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

header {
  position: fixed;
  top: 10px;
  left: 0;
  right: 0;
  margin: 0 auto;
  width: 95%;
  max-width: 1760px;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 2rem;

  background-color: #23252a8f;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 100px;
  border: 1px solid rgba(255, 255, 255, 0.39);
}

h1 {
  display: flex;
  align-items: center;
}

h1 img {
  width: 3rem;
  display: block;
}

nav ul {
  display: flex;
  list-style: none;
  gap: 1.5rem;
  align-items: center;
}

nav ul li a {
  text-decoration: none;
  color: #fff;
  font-weight: normal;
  transition: color 0.3s ease;
  white-space: nowrap;
}

nav ul li a:hover {
  color: #cccccc;
}

.busca-mobile {
  display: none;
}

.acoes-direita {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

#busca {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

#busca input,
.busca-mobile input {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  background-color: transparent;
  border: 1px solid white;
  color: white;
  outline: none;
  width: 110px;
  transition: width 0.3s ease-in-out;
}

#busca input::placeholder,
.busca-mobile input::placeholder {
  color: rgba(255, 255, 255, 0.85);
  opacity: 1;
}

#busca input:focus {
  width: 180px;
}

.btn-icone {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.btn-icone img {
  width: 22px;
  height: 22px;
  display: block;
}

/* Botão Sanduíche (oculto no desktop) */
.menu-sanduiche {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 26px;
  height: 18px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.menu-sanduiche span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: #fff;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

/* Animação do sanduíche virando "X" */
.menu-sanduiche.ativo span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}
.menu-sanduiche.ativo span:nth-child(2) {
  opacity: 0;
}
.menu-sanduiche.ativo span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* --- RESPONSIVIDADE (Tablets e Celulares) --- */
@media (max-width: 1024px) {
  header {
    padding: 0.7rem 1.4rem;
  }

  .menu-sanduiche {
    display: flex;
  }

  nav {
    position: absolute;
    top: calc(100% + 12px);
    left: 0;
    right: 0;
    background-color: #23252ad9;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.39);
    padding: 1.5rem;

    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s;
  }

  nav.aberto {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  nav ul {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.1rem;
  }

  nav ul li {
    width: 100%;
  }

  nav ul li a {
    display: block;
    width: 100%;
    font-size: 1.05rem;
    padding: 0.25rem 0;
  }
}

/* --- CELULARES PEQUENOS (< 600px) --- */
@media (max-width: 600px) {
  header {
    padding: 0.65rem 1.1rem;
  }

  h1 img {
    width: 2.5rem;
  }

  #busca {
    gap: 0.75rem;
  }

  .busca-desktop {
    display: none;
  }

  .busca-mobile {
    display: block;
    margin-bottom: 1.25rem;
  }

  .busca-mobile input {
    width: 100%;
  }
}
</style>