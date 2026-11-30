# Portfólio — Carlos Racobaldo

Portfólio responsivo em **React, Vite e TypeScript**, com componentes Header, About, Skills, Resume, Projects e Footer.

## Executar

Requer Node.js 22.12+ (ou 24 LTS).

```sh
npm install
npm run dev
```

Para gerar a versão de produção:

```sh
npm run build
npm run preview
```

## Personalizar

- `src/data/`: contatos, navegação, competências, experiências, cursos e projetos.
- `src/App.tsx`: composição da página.
- `src/sections/`: conteúdo de cada seção.
- `src/components/`: componentes de layout, elementos reutilizáveis e cards de projetos.
- `src/hooks/`: comportamento reutilizável, como identificação da seção ativa.
- `src/types/`: contratos TypeScript dos dados e componentes.
- `src/styles.css`: cores, tipografia e layouts responsivos.
- `public/curriculo-carlos-racobaldo.pdf`: currículo disponibilizado para download.
- `index.html`: título e descrição usados pelo navegador e buscadores.

O currículo fornecido fundamenta as informações profissionais. Os projetos foram verificados na API pública do GitHub em 13/10/2026. As imagens dos cards são ilustrações feitas em CSS, identificadas como tal, não capturas das aplicações. Os botões levam aos repositórios reais; não foram presumidas demonstrações publicadas.

Funcionalidades: menu móvel com fechamento por Escape, navegação entre seções, indicação da seção atual, filtros de projetos, download do PDF, cursos expansíveis, cópia de e-mail com tratamento de erro, links sociais e suporte a movimento reduzido. As fontes do Google Fonts têm fallback local.

O site é estático e pode ser hospedado a partir da pasta `dist` após o build. Para publicação em subdiretório, ajuste `base` no Vite e os caminhos absolutos dos arquivos públicos.

## Organização

```text
src/
├── components/
│   ├── layout/       # Header e Footer
│   ├── projects/     # ProjectCard e ProjectVisual
│   └── ui/           # SectionLabel e TagList
├── sections/        # Hero, About, Skills, Resume e Projects
├── hooks/           # useActiveSection
├── data/            # Conteúdo separado da apresentação
├── types/           # Tipos compartilhados
├── App.tsx          # Apenas composição da página
├── main.tsx         # Inicialização do React
└── styles.css       # Tema global e estilos responsivos
```

O estado de filtros permanece em Projects; o estado do menu, em Header; o retorno da cópia de e-mail, em Footer. Componentes de apresentação recebem dados por props. O hook useActiveSection gerencia e encerra o IntersectionObserver. Os estilos globais foram preservados para manter a aparência existente.
