"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  budget?: number;
  category?: string;
  skills?: string[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/projects");
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "No se pudieron cargar los proyectos.");
        }

        const data = (await response.json()) as Project[];
        setProjects(data);
      } catch (err) {
        setError((err as Error).message || "Ocurrió un error al cargar los proyectos.");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;

    return projects.filter((project) => {
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category?.toLowerCase().includes(query) ||
        project.skills?.some((skill) => skill.toLowerCase().includes(query))
      );
    });
  }, [projects, search]);

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Buscar proyectos</p>
            <h2 className="text-3xl font-bold text-slate-950">Proyectos abiertos</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar por título, categoría o habilidad"
              className="w-full rounded-full border border-slate-300 bg-slate-50 px-5 py-3 text-slate-700 shadow-sm outline-none transition focus:border-[#14a800] focus:ring-2 focus:ring-[#14a800]/15 sm:w-[28rem]"
            />
            <button
              type="button"
              onClick={() => setSearch("")}
              className="rounded-full bg-[#14a800] px-6 py-3 text-white shadow-lg shadow-[#14a800]/15 transition hover:bg-[#0d7a00]"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-sm">Cargando proyectos...</div>
      ) : error ? (
        <div className="rounded-[32px] border border-red-200 bg-red-50 p-10 text-center text-red-700 shadow-sm">{error}</div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-sm">
          No se encontraron proyectos con esos criterios.
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredProjects.map((project) => (
            <article key={project.id} className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-start">
                <div>
                  <h3 className="text-2xl font-bold text-slate-950">{project.title}</h3>
                  <p className="mt-3 text-slate-600">{project.description}</p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <span className="rounded-full bg-[#eefaf0] px-4 py-2 text-sm font-semibold text-[#0d7a00]">
                    ${project.budget ?? "-"}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
                    {project.category ?? "General"}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {(project.skills ?? []).map((skill) => (
                  <span key={skill} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="rounded-full bg-[#14a800] px-6 py-3 text-white shadow-lg shadow-[#14a800]/15 transition hover:bg-[#0d7a00]"
                >
                  Ver detalles
                </Link>
                <span className="text-sm text-slate-500">Publicado recientemente</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
