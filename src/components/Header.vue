<script setup lang="ts">
import { ref } from 'vue'

const navegacao = ref([
  { nome: 'Lançamentos', link: '/lancamentos' },
  { nome: 'Homens', link: '/homens' },
  { nome: 'Mulheres', link: '/mulheres' },
  { nome: 'Infantil', link: '/infantil' },
  { nome: 'Esportes', link: '/esportes' },
  { nome: 'Black Friday', link: '/black-friday' }
])
</script>

<template>
  <header>
    <h1>
      <img src="../assets/aurae_logo.svg" alt="Logo" />
    </h1>

    <nav>
      <ul>
        <li v-for="nav in navegacao" :key="nav.nome">
          <a :href="nav.link">{{ nav.nome }}</a>
        </li>
      </ul>
    </nav>

    <div>
        <div id="busca">
            <input type="text" placeholder="🔎︎ Buscar" />
            <button>❤︎</button>
            <button>🛒</button>
            <button>👤</button>
        </div>
    </div>
  </header>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

header {
  position: fixed;
  top: 10px;
  left: 0;           /* <-- Adicione isso */
  right: 0;          /* <-- E isso */
  margin: 0 auto;    /* Agora centraliza perfeitamente */
  width: 95vw;        /* Use % em vez de vw para ignorar a barra de rolagem */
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
  display: block; /* Remove o espaço extra abaixo da imagem */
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
}

nav ul li a:hover {
  color: #cccccc;
}

#busca input {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  background-color: transparent; 
  border: 1px solid white;
  color: white;                  
  outline: none;
  width: 100px;
  transition: width 0.3s ease-in-out;
}

#busca input::placeholder {
  color: rgb(255, 255, 255); /* Branco com 70% de opacidade */
  opacity: 1; /* Garante que o Firefox não reduza ainda mais a opacidade padrão */
}

#busca input:focus {
  width: 180px;
}
</style>