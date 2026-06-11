import Link from "next/link";
import { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f3f6fb] text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#14a800]">Dashboard</p>
            <h1 className="text-2xl font-bold text-slate-950">Panel de control</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <Link href="/dashboard/projects" className="rounded-full border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 transition hover:border-[#14a800] hover:text-[#14a800]">
              Buscar proyectos
            </Link>
            <Link href="/dashboard/projects/new" className="rounded-full bg-[#14a800] px-4 py-2 font-semibold text-white transition hover:bg-[#0d7a00]">
              Publicar proyecto
            </Link>
            <Link href="/dashboard/profile" className="rounded-full border border-transparent bg-white px-4 py-2 font-semibold text-slate-700 transition hover:border-[#14a800] hover:text-[#14a800]">
              Mi perfil
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>
    </div>
  );
}
