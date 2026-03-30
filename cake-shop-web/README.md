# Cake Shop Web

Aplicacao e-commerce para venda de bolos com Next.js App Router, TypeScript, TailwindCSS, shadcn/ui, Zustand, Zod e Sanity CMS.

## Requisitos

- Node.js 20+
- Projeto Sanity ja configurado
- Token de escrita do Sanity para criar pedidos

## Configuracao

1. Instale dependencias:

```bash
npm install
```

2. Crie o arquivo `.env.local` a partir de `.env.example`:

```bash
cp .env.example .env.local
```

3. Preencha `SANITY_API_WRITE_TOKEN` com um token de escrita do projeto Sanity.

4. Rode em desenvolvimento:

```bash
npm run dev
```

## Estrutura

- `app/`: paginas e API routes
- `components/`: componentes de UI e dominio
- `lib/`: cliente Sanity, queries, utilitarios
- `services/`: camada de servicos
- `store/`: estado global (carrinho) com Zustand
- `schemas/`: validacoes Zod

## Fluxo

- Home lista bolos disponiveis (`available == true` e `stock > 0`)
- Produto por slug com selecao de quantidade
- Carrinho com persistencia local
- Checkout com validacao Zod
- API `POST /api/orders` valida e cria `customer` + `order` no Sanity
