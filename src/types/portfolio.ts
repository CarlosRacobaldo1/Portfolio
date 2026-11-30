export interface NavigationLink {
  id: string;
  label: string;
}
export type ProjectCategory = "Web & backend" | "Games";
export type ProjectFilter = "Todos" | ProjectCategory;
export type ProjectVisualType = "movies" | "space" | "database" | "platform";
export interface Project {
  name: string;
  category: ProjectCategory;
  subtitle: string;
  description: string;
  tags: string[];
  repo?: string;
  itch?: string;
  visual: ProjectVisualType;
}
