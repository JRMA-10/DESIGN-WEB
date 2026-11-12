<script setup>
import { ref, onMounted } from 'vue'
const localidades = ref([])
import CardPadrao from '@/components/CardPadrao.vue'

// async - porque essa função faz uma conexão externa e o valor pode demorar
async function buscarRespostas() {
  try {
    const resposta = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados')
    const dados = await resposta.json()
    localidades.value = dados
  } catch (erro) {
    console.error('Erro ao buscar conexão:', erro)
  }
}

// onMounted - porque essa função ela vai ser executada quando o componente for montado
onMounted(buscarRespostas)
</script>
<template>
  <div>
    <h2>Localidades</h2>
    <div>
      <CardPadrao v-for="local in localidades" :key="local.id" 
      :titulo="local.nome" 
      :subtitulo="`${local.sigla} | ${local.regiao.nome}`" />
    </div>
  </div>
</template>

<style scoped>
div {
  display: flex; 
  flex-wrap: wrap;
}
</style>