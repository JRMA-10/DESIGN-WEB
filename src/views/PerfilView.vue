<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCatalogoStore } from '@/stores/useCatalogoStore'
import FormularioProduto from '@/components/FormularioProduto.vue'
import type { CatalogoItem } from '@/types/catalogos'

defineOptions({
  name: 'PerfilView'
})

const router = useRouter()
const catalogoStore = useCatalogoStore()
const mensagemSucesso = ref('')

function aoSalvarProduto(dados: Omit<CatalogoItem, 'id' | 'carrinho'>) {
  catalogoStore.adicionarProduto(dados)
  mensagemSucesso.value = `"${dados.titulo}" foi cadastrado no catálogo!`

  setTimeout(() => {
    router.push('/')
  }, 900)
}
</script>

<template>
  <main class="perfil-view">
    <p v-if="mensagemSucesso" class="sucesso-banner">{{ mensagemSucesso }}</p>
    <FormularioProduto @salvar-produto="aoSalvarProduto" />
  </main>
</template>

<style scoped>
.perfil-view {
  min-height: 80vh;
  padding: 104px 5% 72px;
  background-color: #fafafa;
}

.sucesso-banner {
  max-width: 680px;
  margin: 0 auto 20px;
  padding: 14px 18px;
  border-radius: 12px;
  background-color: #e8f8e2;
  color: #1b5e20;
  font-family: 'Montserrat', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
}
</style>