<script setup lang="ts">
import { ref, computed } from 'vue'
import type { CatalogoItem, Tamanho } from '@/types/catalogos'

defineOptions({
  name: 'FormularioProduto'
})

const emit = defineEmits<{
  (e: 'salvar-produto', produto: Omit<CatalogoItem, 'id' | 'carrinho'>): void // Dispara o evento com os dados do produto, omitindo 'id' e 'carrinho' que serão gerados posteriormente
}>()

const opcoesTamanho: Tamanho[] = ['PP', 'P', 'M', 'G', 'GG']
const categoriasDisponiveis = [
  'Homens',
  'Mulheres',
  'Infantil',
  'Esportes',
  'Lançamentos',
  'Black Friday'
]

const titulo = ref('')
const preco = ref<number | string>('')
const categoria = ref('Homens')
const tamanhosSelecionados = ref<Tamanho[]>(['P', 'M', 'G'])
const imagemURL = ref('')
const descricao = ref('')
const erroMsg = ref('')

const precoNumerico = computed(() => Number(preco.value))

function alternarTamanho(tam: Tamanho) { // Selecionando os tamanhos disponíveis para o produto
  const idx = tamanhosSelecionados.value.indexOf(tam)
  if (idx >= 0) {
    tamanhosSelecionados.value.splice(idx, 1)
  } else {
    tamanhosSelecionados.value.push(tam)
  }
}

function aoEnviar() {
  erroMsg.value = ''

  if (!titulo.value.trim()) {
    erroMsg.value = 'Informe o título do produto.'
    return
  }

  if (Number.isNaN(precoNumerico.value) || precoNumerico.value <= 0) {
    erroMsg.value = 'Informe um preço válido maior que zero.'
    return
  }

  if (!categoria.value.trim()) {
    erroMsg.value = 'Selecione ou informe a categoria.'
    return
  }

  if (tamanhosSelecionados.value.length === 0) {
    erroMsg.value = 'Selecione pelo menos um tamanho.'
    return
  }

  if (!imagemURL.value.trim()) {
    erroMsg.value = 'Informe a URL ou caminho da imagem do produto.'
    return
  }

  if (!descricao.value.trim()) {
    erroMsg.value = 'Informe a descrição do produto.'
    return
  }

  emit('salvar-produto', {
    titulo: titulo.value.trim(),
    preco: precoNumerico.value,
    categoria: categoria.value.trim(),
    tamanhos: [...tamanhosSelecionados.value],
    imagemURL: imagemURL.value.trim(),
    descricao: descricao.value.trim()
  })

  titulo.value = ''
  preco.value = ''
  tamanhosSelecionados.value = ['P', 'M', 'G']
  imagemURL.value = ''
  descricao.value = ''
}
</script>

<template>
  <form class="form-produto" @submit.prevent="aoEnviar">
    <h2>Registrar Novo Produto</h2>
    <p class="subtitulo">Preencha todos os campos para adicionar ao catálogo da loja.</p>

    <p v-if="erroMsg" class="erro-msg">{{ erroMsg }}</p>

    <div class="campo">
      <label for="titulo">Nome / Título do produto</label>
      <input
        id="titulo"
        v-model="titulo"
        type="text"
        placeholder="Ex.: Camiseta Linho Minimalista"
      />
    </div>

    <div class="linha-dupla">
      <div class="campo">
        <label for="preco">Preço (R$)</label>
        <input
          id="preco"
          v-model="preco"
          type="number"
          step="0.01"
          min="0.01"
          placeholder="Ex.: 199.90"
        />
      </div>

      <div class="campo">
        <label for="categoria">Categoria</label>
        <select id="categoria" v-model="categoria">
          <option v-for="cat in categoriasDisponiveis" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>
      </div>
    </div>

    <div class="campo">
      <span class="label-bloco">Tamanhos disponíveis</span>
      <div class="tamanhos-grid">
        <button
          v-for="tam in opcoesTamanho"
          :key="tam"
          type="button"
          class="tam-pill"
          :class="{ ativo: tamanhosSelecionados.includes(tam) }"
          @click="alternarTamanho(tam)"
        >
          {{ tam }}
        </button>
      </div>
    </div>

    <div class="campo">
      <label for="imagemURL">URL da imagem</label>
      <input
        id="imagemURL"
        v-model="imagemURL"
        type="url"
        placeholder="https://exemplo.com/imagem-produto.jpg"
      />
      <div v-if="imagemURL.trim()" class="preview-box">
        <img :src="imagemURL.trim()" alt="Prévia do produto" />
      </div>
    </div>

    <div class="campo">
      <label for="descricao">Descrição</label>
      <textarea
        id="descricao"
        v-model="descricao"
        rows="4"
        placeholder="Descreva o tecido, caimento, composição e detalhes da peça..."
      ></textarea>
    </div>

    <button type="submit" class="btn-salvar">Cadastrar Produto</button>
  </form>
</template>

<style scoped>
.form-produto {
  max-width: 680px;
  margin: 0 auto;
  background-color: #ffffff;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
  font-family: 'Montserrat', sans-serif;
  color: #1f1f1f;
}

.form-produto h2 {
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0;
}

.subtitulo {
  font-size: 0.85rem;
  color: #666666;
  margin: -12px 0 4px;
}

.erro-msg {
  background-color: #fdecea;
  color: #b71c1c;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 0.82rem;
  font-weight: 500;
  margin: 0;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.campo label,
.label-bloco {
  font-size: 0.85rem;
  font-weight: 600;
  color: #1f1f1f;
}

.campo input,
.campo select,
.campo textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid #d4d4d4;
  border-radius: 10px;
  font-size: 0.9rem;
  font-family: inherit;
  color: #1f1f1f;
  background-color: #fafafa;
  outline: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.campo input:focus,
.campo select:focus,
.campo textarea:focus {
  border-color: #e27a4d;
  background-color: #ffffff;
}

.linha-dupla {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.tamanhos-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tam-pill {
  min-width: 48px;
  height: 40px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1.5px solid #222222;
  background-color: #ffffff;
  color: #1f1f1f;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tam-pill.ativo {
  background-color: #1f1f1f;
  color: #ffffff;
}

.preview-box {
  margin-top: 6px;
  width: 120px;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e5e5e5;
  background-color: #f2f2f2;
}

.preview-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.btn-salvar {
  margin-top: 6px;
  background-color: #6fd943;
  color: #111111;
  border: none;
  border-radius: 50px;
  padding: 13px 24px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-salvar:hover {
  background-color: #5ec734;
  transform: translateY(-1px);
}

@media (max-width: 600px) {
  .form-produto {
    padding: 22px 18px;
  }

  .linha-dupla {
    grid-template-columns: 1fr;
  }
}
</style>