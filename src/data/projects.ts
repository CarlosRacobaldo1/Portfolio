import type { Project, ProjectFilter } from "../types/portfolio";
export const projectFilters: readonly ProjectFilter[] = [
  "Todos",
  "Web & backend",
  "Games",
];

export const projects: Project[] = [
  {
    name: "Movie Catalogue",
    category: "Web & backend",
    subtitle: "APLICAÇÃO FULL-STACK",
    description:
      "Catálogo de filmes com uma aplicação full-stack que reúne JavaScript, Java, Spring Boot e PostgreSQL.",
    tags: ["JavaScript", "Spring Boot", "PostgreSQL"],
    repo: "Movie-Catalogue",
    visual: "movies",
  },
  {
    name: "Space Defender",
    category: "Games",
    subtitle: "DESENVOLVIMENTO DE JOGOS",
    description:
      "Jogo de tiro 2D com perspectiva top-down. Uma exploração de desenvolvimento de jogos e experiências interativas.",
    tags: ["Game Dev", "2D", "Top-down"],
    itch: "spacedefender",
    visual: "space",
  },
  {
    name: "Workshop MongoDB",
    category: "Web & backend",
    subtitle: "BACKEND & BANCO DE DADOS",
    description:
      "Projeto de backend que combina Spring Boot e MongoDB para explorar o desenvolvimento com banco de dados não relacional.",
    tags: ["Java", "Spring Boot", "MongoDB"],
    repo: "WorkShop-MongoDB",
    visual: "database",
  },
  {
    name: "TileVania",
    category: "Games",
    subtitle: "DESENVOLVIMENTO DE JOGOS",
    description:
      "Jogo de plataforma desenvolvido com Unity, unindo programação e construção de uma experiência em 2D.",
    tags: ["Unity", "Plataforma", "2D"],
    repo: "TileVania",
    visual: "platform",
  },
];
