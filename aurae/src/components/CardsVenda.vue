<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";

defineOptions({
  name: "CardsVenda",
});

const props = defineProps<{
  id: number;
  titulo: string;
  preco: number;
  imagem: string;
}>();

const router = useRouter();

const precoFormatado = computed(() =>
  props.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
);

const abrirProduto = () => {
  router.push({ name: "produto", params: { id: props.id } });
};
</script>

<template>
  <article @click="abrirProduto">
    <picture class="card-imagem">
      <img :src="imagem" :alt="titulo" />
    </picture>
    <div class="card-info">
      <h3>{{ titulo }}</h3>
      <p>{{ precoFormatado }}</p>
      <button type="button" @click.stop="abrirProduto">
        Comprar / Ver produto
      </button>
    </div>
  </article>
</template>

<style scoped>

article {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 16px;
  background-color: #ffffff;
  cursor: pointer;
  transition: box-shadow 0.25s ease, transform 0.2s ease;
}

article:hover {
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.14);
  transform: translateY(-2px); /* O conteúdo sobre um pouco  */
}

.card-imagem {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 16px 16px 0 0;
  overflow: hidden;
  background-color: #eaeaea;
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
  background-color: #ffffff;
  border-radius: 0 0 16px 16px;
  padding: 0.6rem;
  flex: 1;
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
  margin-top: auto;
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