# Birdworks

Site da Birdworks, no ar em [www.birdworks.com.br](https://www.birdworks.com.br).

React, TypeScript e Vite, publicado no GitHub Pages.

## Rodando

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # gera o site em dist/
npm run preview   # serve o dist/ localmente
```

## Conteúdo

| O quê | Onde |
|---|---|
| Perfil, cartão de embarque, projetos e redes | [`src/content.ts`](src/content.ts) |
| Textos da interface (PT/EN) | [`src/i18n.tsx`](src/i18n.tsx) |
| Imagens dos projetos | [`public/projetos/`](public/projetos/) |
| Logo (clara e escura) | [`src/assets/`](src/assets/) |
| Favicon e apple-touch-icon | [`public/`](public/) |

### Projetos

Cada projeto é um objeto em `projects`, no `content.ts`, e ganha uma página em `/#/voo/<code>`.
O corpo da página (`body`) é uma lista de blocos: `heading`, `text`, `image`, `split`, `gallery` e `link`.

Use imagens `.webp`. A capa funciona melhor em paisagem, por volta de 1200×800.

## Deploy

Todo push na `main` roda [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que gera o site e publica no GitHub Pages.

Em **Settings → Pages**, a source é **GitHub Actions** e o domínio fica em **Custom domain**.
