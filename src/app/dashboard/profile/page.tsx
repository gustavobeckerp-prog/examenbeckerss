export default function ProfilePage() {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Mi perfil</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Resumen de cuenta</h1>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-950">Información básica</h2>
          <div className="mt-6 space-y-4 text-slate-600">
            <div>
              <p className="text-sm font-semibold text-slate-900">Nombre</p>
              <p>Usuario pendiente de login</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Correo</p>
              <p>usuario@ejemplo.com</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Rol</p>
              <p>CLIENTE / FREELANCER</p>
            </div>
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-950">Acciones rápidas</h2>
          <div className="mt-6 space-y-4">
            <button className="w-full rounded-full bg-[#14a800] px-5 py-3 text-white transition hover:bg-[#0d7a00]">
              Editar perfil
            </button>
            <button className="w-full rounded-full border border-[#14a800] bg-white px-5 py-3 text-[#14a800] transition hover:bg-[#eef8ed]">
              Ver proyectos publicados
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
