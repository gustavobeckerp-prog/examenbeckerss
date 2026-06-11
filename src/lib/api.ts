const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3002";

export interface Project {
  id: string;
  title: string;
  description: string;
  budget?: number;
  category?: string;
  skills?: string[];
  client?: {
    name?: string;
    email?: string;
  };
  status?: string;
  fileUrl?: string | null;
}

export async function getProjects(): Promise<Project[]> {
  const response = await fetch(`${API_BASE}/projects`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("No fue posible obtener los proyectos.");
  }

  return (await response.json()) as Project[];
}

export async function getProjectById(projectId: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.id === projectId) ?? null;
}
