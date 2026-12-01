# Birdworks

Portfolio pessoal com tema de aviação. React + TypeScript + Vite, hospedado no GitHub Pages.

## Rodando local

```bash
npm install
npm run dev
```

## Editando o conteúdo

Tudo fica em [`src/content.ts`](src/content.ts): perfil, projetos (voos), redes sociais (frequências).
Textos fixos da interface, em PT e EN, ficam em [`src/i18n.tsx`](src/i18n.tsx).
A logo tem uma versão por tema: [`src/assets/logo-light.webp`](src/assets/logo-light.webp) e [`src/assets/logo-dark.webp`](src/assets/logo-dark.webp). O favicon e o apple-touch-icon ficam em `public/`.

## Deploy

Todo push na `main` roda o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
Uma vez só: em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.

O site usa domínio próprio, configurado em **Settings → Pages → Custom domain**, e fica na raiz
do domínio (`base: '/'` em [`vite.config.ts`](vite.config.ts)). Sem domínio próprio, no endereço
`https://extrasza.github.io/Birdworks/`, a `base` teria que voltar a ser `'/Birdworks/'`.
