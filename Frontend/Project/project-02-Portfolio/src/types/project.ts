export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image?: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}
