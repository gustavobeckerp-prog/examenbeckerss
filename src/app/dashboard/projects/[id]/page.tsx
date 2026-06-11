import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectById } from "@/lib/api";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Detalle del proyecto</p>
            <h1 className="mt-3 text-4xl font-bold text-slate-950">{project.title}</h1>
          </div>
          <span className="rounded-full bg-[#eefaf0] px-4 py-2 text-sm font-semibold text-[#0d7a00]">${project.budget ?? "-"}</span>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="text-slate-600">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {(project.skills ?? []).map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm text-slate-500">Cliente</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{project.client?.name ?? project.client?.email ?? "Cliente anónimo"}</p>
            <div className="mt-6 space-y-3">
              <p className="text-slate-600">
                Estado: <span className="font-semibold text-slate-900">{project.status ?? "Abierto"}</span>
              </p>
              <p className="text-slate-600">
                Categoría: <span className="font-semibold text-slate-900">{project.category ?? "General"}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-slate-950">Propuestas recibidas</h2>
          <Link href={`/dashboard/projects/${project.id}/propose`} className="rounded-full bg-[#14a800] px-5 py-3 text-white transition hover:bg-[#0d7a00]">
            Enviar propuesta
          </Link>
        </div>

        <div className="mt-8 space-y-4 text-slate-600">
          <p>No hay propuestas disponibles en esta vista.</p>
          <p>Envía una propuesta para comenzar a competir por este proyecto.</p>
        </div>
      </div>
    </div>
  );
}
