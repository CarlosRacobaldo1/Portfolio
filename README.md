# Portfólio - Carlos Racobaldo

Portfólio responsivo em **Next.js (App Router), Tailwind CSS e TypeScript**.

## Desenvolvimento

Requer Node.js 22.12+ (ou 24 LTS).

```sh
npm install
npm run dev
```

Abra [localhost:3000](http://localhost:3000).

## Produção

```sh
npm run build
```

O build exporta o site para a pasta `out/`, pronta para hospedagem estática. Para conferir o build localmente, sirva a pasta com um servidor estático, por exemplo `npx serve out`.

## Personalizar

- `src/app/page.tsx` reúne as seções da página.
- `src/app/layout.tsx` define o idioma, o título, a descrição e o ícone da aba.
- `src/app/globals.css` configura os tokens do Tailwind e os estilos compartilhados.
- `src/components/` e `src/sections/` contêm a interface e suas classes Tailwind.
- `src/data/` contém contatos, navegação, competências, experiências, cursos e projetos.
- `public/curriculo-carlos-racobaldo.pdf` é o currículo disponível para download.

O portfólio inclui menu móvel, indicação da seção atual, filtros de projetos, cursos expansíveis, cópia de e-mail e suporte a movimento reduzido. Os cards usam ilustrações estilizadas e levam ao GitHub ou ao itch.io, conforme os dados de cada projeto.
