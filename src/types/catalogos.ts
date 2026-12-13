export type Tamanho = 'PP' | 'P' | 'M' | 'G' | 'GG'

export interface CatalogoItem {
  id: number
  titulo: string
  preco: number
  categoria: string
  tamanhos: Tamanho[]
  imagemURL: string
  imagens: string[]
  descricao: string
  carrinho: boolean
}