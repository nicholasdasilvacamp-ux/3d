# Voolt3D

Loja Voolt3D (Next.js 16 / App Router, TypeScript, Tailwind 4), com dados de catálogo mockados.

## Como rodar

```bash
npm install
npm run dev -- --port 3100     # http://localhost:3100
npm run build && npm start      # produção (páginas pré-renderizadas)
npm run lint                    # ESLint
npx tsc --noEmit                # typecheck
```

## Pontos importantes

- **Demonstração de portfólio**: acesso sem redirecionamento por dispositivo. Não é uma loja oficial e não realiza vendas ou pagamentos.
- **Protótipo**: carrinho, frete, cupom e newsletter são simulados; nenhum dado sai do navegador.
- **Catálogo**: dados em `src/data/` (produtos, categorias, navegação, blog), gerados a partir de `src/data/generated/*.json`. Trocar por uma API real significa substituir as funções de leitura em `src/data/products.ts` e `src/data/productDetails.ts`.
- **Imagens**: `scripts/optimize-images.mjs` converte e redimensiona os originais em `public/assets`.

## Estrutura

```
src/
  app/            rotas (App Router)
  components/      componentes de UI, por área (home, produto, layout, carrinho)
  data/            catálogo, navegação e conteúdo mockados
  lib/             utilitários (carrinho, dinheiro, swiper)
  styles/          CSS do tema + tokens do design system
scripts/           geração/otimização de imagens
```

## Publicação

Projeto Next.js com código-fonte. Execute `npm ci` e `npm run build` antes de publicar em hospedagem compatível com Next.js. A compilação não foi validada neste ambiente. Confirme os direitos de uso dos recursos de marca antes de publicar. Créditos e referências originais foram preservados.
