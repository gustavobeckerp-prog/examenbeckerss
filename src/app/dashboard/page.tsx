import Link from "next/link";

export default function DashboardHomePage() {
  return (
    <main className="min-h-screen bg-[#f3f6fb] py-10 px-4">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Dashboard</p>
              <h1 className="mt-3 text-4xl font-bold text-slate-950">Bienvenido al panel de proyectos</h1>
              <p className="mt-4 max-w-2xl text-slate-600">
                Explora oportunidades, publica nuevos proyectos y administra tus propuestas desde un solo lugar.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:w-auto">
              <Link href="/dashboard/projects" className="rounded-full bg-[#14a800] px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-[#0d7a00]">
                Buscar proyectos
              </Link>
              <Link href="/dashboard/profile" className="rounded-full border border-slate-300 bg-white px-6 py-4 text-center text-base font-semibold text-slate-700 transition hover:border-[#14a800] hover:text-[#14a800]">
                Ver perfil
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <article className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Tus métricas</p>
                <h2 className="mt-3 text-3xl font-bold text-slate-950">Proyectos abiertos</h2>
              </div>
              <span className="rounded-full bg-[#eefaf0] px-4 py-2 text-sm font-semibold text-[#0d7a00]">Actualizado</span>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Proyectos", value: "12" },
                { label: "Propuestas", value: "34" },
                { label: "Contrataciones", value: "8" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-[24px] bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-950">{stat.value}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Recomendaciones</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">Consejos rápidos</h2>
            <div className="mt-6 space-y-4 text-slate-600">
              <p className="rounded-3xl bg-slate-50 p-4">Actualiza tu perfil para recibir propuestas mejor calificadas por los clientes.</p>
              <p className="rounded-3xl bg-slate-50 p-4">Publica proyectos con requerimientos claros y presupuestos competitivos.</p>
              <p className="rounded-3xl bg-slate-50 p-4">Responde rápido a las propuestas para mantener tu flujo de trabajo activo.</p>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
