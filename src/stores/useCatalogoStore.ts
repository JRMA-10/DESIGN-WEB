import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CatalogoItem } from '@/types/catalogos'
import { catalogos as catalogoBase } from '@/data/catalogoData'

const STORAGE_KEY = 'aurae_catalogos_35_v5'

export const useCatalogoStore = defineStore('catalogos', () => {
  const carregarCatalogo = (): CatalogoItem[] => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY)
      if (salvo) {
        const parsed = JSON.parse(salvo) as CatalogoItem[]
        // if (Array.isArray(parsed) && parsed.length === catalogoBase.length) {
                //return parsed
                //}
        if (Array.isArray(parsed) && parsed.length === catalogoBase.length) {
          return parsed
        }
      }
    } catch (erro) {
      console.error('Erro ao ler localStorage:', erro)
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(catalogoBase))
    return [...catalogoBase]
  }

  const catalogos = ref<CatalogoItem[]>(carregarCatalogo())
  const categoriaSelecionada = ref<string>('Todos')

  watch(
    catalogos,
    (listaAtualizada) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(listaAtualizada))
      } catch (erro) {
        console.error('Erro ao salvar localStorage:', erro)
      }
    },
    { deep: true }
  )

  const produtosFiltrados = computed(() => {
    if (!categoriaSelecionada.value || categoriaSelecionada.value === 'Todos') {
      return catalogos.value
    }
    return catalogos.value.filter(
      (item) => item.categoria.toLowerCase() === categoriaSelecionada.value.toLowerCase()
    )
  })

  const itensCarrinho = computed(() =>
    catalogos.value.filter((item) => item.carrinho)
  )

  const selecionarCategoria = (categoria: string) => {
    categoriaSelecionada.value = categoria || 'Todos'
  }

  const adicionarAoCarrinho = (id: number) => {
    const item = catalogos.value.find((p) => p.id === id)
    if (item) item.carrinho = true
  }

  const removerDoCarrinho = (id: number) => {
    const item = catalogos.value.find((p) => p.id === id)
    if (item) item.carrinho = false
  }

  const adicionarProduto = (dados: Omit<CatalogoItem, 'id' | 'carrinho'>) => {
    const maiorId = catalogos.value.reduce((max, item) => (item.id > max ? item.id : max), 0)
    catalogos.value.unshift({
      ...dados,
      id: maiorId + 1,
      carrinho: false
    })
  }

  return {
    catalogos,
    categoriaSelecionada,
    produtosFiltrados,
    itensCarrinho,
    selecionarCategoria,
    adicionarAoCarrinho,
    removerDoCarrinho,
    adicionarProduto
  }
})