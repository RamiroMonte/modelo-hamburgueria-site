# Modelo Hamburgueria Site

Template de site para hamburgueria artesanal desenvolvido com Next.js 16 e Tailwind CSS.

## Funcionalidades

- Design moderno e responsivo com tema escuro
- Cardapio com hamburgeres e combos
- Integracao com WhatsApp para pedidos
- Secao de horarios de funcionamento
- Links para redes sociais (Instagram, WhatsApp)
- Mapa com localizacao
- Botao flutuante do WhatsApp
- Otimizado para SEO

## Tech Stack

- **Framework:** Next.js 16 com App Router
- **React:** 19
- **Estilizacao:** Tailwind CSS 4
- **Linguagem:** TypeScript

## Como Usar

1. Clone o repositorio
2. Instale as dependencias:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse [http://localhost:3000](http://localhost:3000)

## Customizacao

Para personalizar o template para seu negocio, edite o arquivo `app/page.tsx`:

- **Informacoes de contato:** WhatsApp, telefone, email, endereco
- **Cardapio:** Itens do menu, precos, descricoes
- **Combos:** Ofertas e promocoes
- **Horarios:** Dias e horarios de funcionamento
- **Cores:** Ajuste em `app/globals.css`

## Scripts

```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de producao
npm start        # Iniciar servidor de producao
npm run lint     # Verificar codigo com ESLint
```

## Estrutura

```
app/
  layout.tsx     # Layout principal
  page.tsx       # Pagina inicial (todo o conteudo)
  globals.css    # Estilos globais
public/          # Arquivos estaticos
```

## Deploy

O template pode ser facilmente deployado na Vercel ou qualquer plataforma que suporte Next.js.

## Licenca

Livre para uso comercial e pessoal.
