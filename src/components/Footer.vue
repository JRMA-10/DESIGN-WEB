<template>
  <footer>
    <div class="container">
      <!-- Coluna 1: Logo e Slogan -->
      <div class="marca">
        <RouterLink to="/" aria-label="Ir para a página inicial">
          <img src="../assets/aurae_logo.svg" alt="AURAE" />
        </RouterLink>
        <p>Uma nova era no seu vestir.</p>
      </div>

      <!-- Coluna 2: Links de Navegação -->
      <nav aria-label="Categorias">
        <ul>
          <li v-for="item in linksNavegacao" :key="item.nome">
            <RouterLink :to="item.to">{{ item.nome }}</RouterLink>
          </li>
        </ul>
      </nav>

      <!-- Coluna 3: Contato -->
      <div class="contato">
        <h3>Contato</h3>
        <ul>
          <li>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
              />
            </svg>
            <span>São Paulo</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
              />
            </svg>
            <span>(84) 991000030</span>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
            <span>auraeatendimento@gmail.com</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Linha Divisória e Copyright -->
    <div class="copyright">
      <p>© 2026 AURAE. Todos os direitos reservados.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
defineOptions({
  name: 'Footer'
})

const linksNavegacao = [
  { nome: 'LANÇAMENTOS', to: '/lancamentos' },
  { nome: 'HOMENS', to: '/homens' },
  { nome: 'MULHERES', to: '/mulheres' },
  { nome: 'INFANTIL', to: '/infantil' },
  { nome: 'ESPORTES', to: '/esportes' },
  { nome: 'BLACK FRIDAY', to: '/black-friday' }
]
</script>

<style scoped>
footer {
  background-color: #2c2d30;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  padding: 60px 8% 35px;
  width: 100%;
  box-sizing: border-box;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 40px;
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
}

/* Coluna 1: Marca */
.marca {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.marca img {
  width: 10rem;
  object-fit: contain;
  display: block;
}

.marca p {
  font-size: 13px;
  font-weight: 300;
  color: #e0e0e0;
  margin: 0;
}

/* Coluna 2: Links */
nav ul {
  gap: 18px;
}

nav a {
  text-decoration: none;
  color: #d1d1d1;
  font-size: 14px;
  letter-spacing: 1px;
  transition: color 0.2s ease;
}

nav a:hover,
nav a.router-link-active {
  color: #ffffff;
}

/* Coluna 3: Contato */
.contato h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 22px;
}

.contato ul {
  gap: 20px;
}

.contato li {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 16px;
  font-weight: 300;
  color: #d1d1d1;
}

.contato svg {
  width: 16px;
  height: 16px;
  color: #ffffff;
  flex-shrink: 0;
}

/* Parte Inferior */
.copyright {
  max-width: 1300px;
  margin: 50px auto 0;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
  text-align: center;
}

.copyright p {
  font-size: 11px;
  font-weight: 300;
  color: #d1d1d1;
  margin: 0;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    gap: 35px;
  }
}
</style>