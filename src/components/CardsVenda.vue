<template>
  <article class="card-venda">
    <picture class="card-imagem">
      <img src="../assets/imagens_venda.svg" alt="Vasco da gama" />
    </picture>
    <div class="card-info">
      <h3>Vestido Vasco da Gama</h3>
      <p>R$ 250,00</p>
      <button>Adicionar ao carrinho</button>
    </div>
  </article>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap');
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Montserrat', sans-serif;
}

.card-venda {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.card-imagem {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 16px;
  overflow: hidden;
  background-color: #eaeaea;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
  margin-bottom: 12px;
}

.card-imagem img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.card-info h3 {
  font-size: 0.9rem;
  font-weight: 700;
  color: #1f1f1f;
  margin-bottom: 4px;
}

.card-info p {
  font-size: 0.85rem;
  font-weight: 600;
  color: #2b2b2b;
  margin-bottom: 12px;
}

.card-info button {
  width: 100%;
  background-color: #77d353;
  color: #ffffff;
  border: none;
  padding: 9px 16px;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.25s ease;
}

.card-info button:hover {
  background-color: #64bf41;
}
</style>

<script>
export default {
  name: "CardsVenda"
}
</script>