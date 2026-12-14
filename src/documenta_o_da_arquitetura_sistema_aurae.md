# Documentação da Arquitetura do Sistema — AURAE

Este documento descreve a organização de pastas e a função de cada arquivo do e-commerce **AURAE**, construído com **Vue 3**, **TypeScript**, **Pinia**, **Vue Router** e persistência local via **`localStorage`**.

## Mapa Visual da Estrutura (`src/`)

```text
src/
├── assets/
│   ├── css/
│   │   └── main.css
│   ├── aurae_logo.svg
│   ├── carrinho.svg
│   ├── coracao.svg
│   ├── imagem_inicial.svg
│   ├── imagens_venda.svg
│   ├── lupa.png
│   ├── onda.svg
│   └── perfil.svg
├── components/
│   ├── CardsVenda.vue
│   ├── Footer.vue
│   ├── FormularioProduto.vue
│   ├── Header.vue
│   ├── itemCarrinho.vue
│   └── ProdutoDetalhe.vue
├── data/
│   └── catalogoData.ts
├── router/
│   └── index.ts
├── stores/
│   ├── counter.ts
│   └── useCatalogoStore.ts
├── types/
│   └── catalogos.ts
├── views/
│   ├── CarrinhoView.vue
│   ├── CategoriaView.vue
│   ├── HomeView.vue
│   ├── PerfilView.vue
│   └── ProdutoView.vue
├── App.vue
└── main.ts
```

## 1. Arquivos Raiz de Inicialização (`src/`)

* **`main.ts`**: Ponto de entrada da aplicação. Cria a instância do Vue 3, registra o **Pinia** (gerenciamento de estado), registra o **Vue Router** (rotas), importa o CSS global (`assets/css/main.css`) e monta o componente raiz na página.
* **`App.vue`**: Componente principal da interface. Mantém a estrutura base da aplicação e renderiza a rota ativa por meio do `<RouterView />`.

## 2. Tipagem e Dados (`src/types/` e `src/data/`)

* **`src/types/catalogos.ts`**: Define os contratos e tipos TypeScript do domínio do e-commerce, como `CatalogoItem`, `Tamanho` (`PP`, `P`, `M`, `G`, `GG`) e propriedades como `id`, `titulo`, `preco`, `categoria`, `tamanhos`, `imagemURL`, `imagens` (3 ângulos/fotos para o carrossel), `descricao` e `carrinho`.
* **`src/data/catalogoData.ts`**: Base de dados inicial tipada (`export const catalogos: CatalogoItem[]`), utilizada pela store quando não há dados salvos no `localStorage` ou quando o cache local precisa ser renovado.

## 3. Gerenciamento de Estado Global e Persistência (`src/stores/`)

* **`src/stores/useCatalogoStore.ts`**: Store central em Pinia responsável por:
  * Carregar o catálogo inicial a partir do `localStorage` (com fallback para `catalogoData.ts` caso ainda não exista cache ou a quantidade/estrutura seja diferente).
  * Sincronizar automaticamente com o `localStorage` via `watch` (`deep: true`) sempre que há alteração nos produtos, no estado do carrinho ou no cadastro de novos itens, garantindo que as mudanças persistam após recarregar a página (`F5`).
  * Filtrar itens por categoria (`Homens`, `Mulheres`, `Infantil`, `Esportes`, `Lançamentos`, `Black Friday` ou todos).
  * Gerenciar o carrinho (adicionar, remover e listar itens marcados).
  * Cadastrar novos produtos dinamicamente no catálogo.
* **`src/stores/counter.ts`**: Store auxiliar padrão/exemplo do Pinia.

## 4. Rotas (`src/router/`)

* **`src/router/index.ts`**: Configura todas as rotas da aplicação usando `createRouter` e `createWebHistory`, conectando os caminhos da URL às *views* (`HomeView`, `CategoriaView`, `ProdutoView`, `CarrinhoView` e `PerfilView`) e controlando o comportamento de rolagem na navegação.

## 5. Páginas / Telas (`src/views/`)

* **`HomeView.vue`**: Página inicial da loja. Apresenta a vitrine e renderiza os cards dos produtos usando `CardsVenda.vue`.
* **`CategoriaView.vue`**: Página dedicada à exibição filtrada por categoria, mostrando apenas as peças correspondentes à seção acessada.
* **`ProdutoView.vue`**: Página de visualização de um item específico a partir do parâmetro `id` da rota, passando os dados completos do produto para `ProdutoDetalhe.vue`.
* **`CarrinhoView.vue`**: Tela do carrinho de compras. Lista os itens adicionados usando `itemCarrinho.vue`, permite remoção e exibe o resumo dos itens selecionados.
* **`PerfilView.vue`**: Tela de perfil/gerenciamento, onde o usuário preenche o `FormularioProduto.vue` para adicionar novos itens ao catálogo e persistir no `localStorage`.

## 6. Componentes Reutilizáveis (`src/components/`)

* **`Header.vue`**: Cabeçalho com logo, links de navegação para categorias/páginas e acesso às rotas de carrinho e perfil.
* **`Footer.vue`**: Rodapé da loja com identidade da marca (`AURAE`), slogan, links de redirecionamento para as páginas/categorias, contato e direitos autorais.
* **`CardsVenda.vue`**: Card visual de cada produto na vitrine ou categoria, exibindo imagem principal, título, preço e link para os detalhes do item.
* **`ProdutoDetalhe.vue`**: Componente completo da página de produto. Exibe o **carrossel com múltiplas imagens** (setas, indicadores, suporte a toque e troca de ângulos/fotos), seletor de tamanho, favorito, compartilhamento, botão de adicionar ao carrinho e descrição expansível ("Ler mais...").
* **`itemCarrinho.vue`**: Exibe cada produto adicionado ao carrinho e permite gerenciar/remover o item.
* **`FormularioProduto.vue`**: Formulário para cadastro de novos produtos (título, preço, categoria, tamanhos, imagens e descrição), enviando os dados para a `useCatalogoStore`.

## 7. Recursos Estáticos e Estilos (`src/assets/`)

* **`assets/css/main.css`**: Estilos globais, variáveis, tipografia e resets da aplicação.
* **Ícones e Ilustrações (`src/assets/`)**:
  * `aurae_logo.svg`: Logotipo oficial da marca AURAE.
  * `carrinho.svg`: Ícone do carrinho de compras.
  * `coracao.svg`: Ícone de favoritos/curtir.
  * `imagem_inicial.svg`: Arte/ilustração da seção inicial.
  * `imagens_venda.svg`: Arte/ilustração auxiliar da área de vendas.
  * `lupa.png`: Ícone de busca.
  * `onda.svg`: Elemento gráfico em onda usado no layout/fundo.
  * `perfil.svg`: Ícone de perfil do usuário.

## Fluxo Geral de Funcionamento (com Pinia + `localStorage`)

1. **`main.ts`** inicia o app com **Pinia** e **Vue Router** e carrega **`App.vue`**.
2. **`useCatalogoStore.ts`** lê os dados persistidos no **`localStorage`**; se não houver dados válidos salvos, carrega a base inicial de **`catalogoData.ts`** e grava no `localStorage`.
3. O usuário navega pelas rotas em **`router/index.ts`** (`HomeView`, `CategoriaView`, `ProdutoView`, `CarrinhoView`, `PerfilView`).
4. Ações como cadastrar produto ou alterar o estado no carrinho atualizam a store reativa e são automaticamente salvas no **`localStorage`**, mantendo os dados preservados entre recarregamentos da página.