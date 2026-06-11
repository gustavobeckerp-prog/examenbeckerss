"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main className="min-h-screen bg-[#eef8ed] text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight text-[#0f9b00]">
            Workana
          </Link>

          <nav className="flex items-center gap-6">
            {session ? (
              <>
                <Link href="/dashboard/profile" className="text-slate-700 transition hover:text-[#14a800]">
                  Mi Perfil
                </Link>
                {session.user.role === "CLIENT" && (
                  <Link
                    href="/dashboard/projects/new"
                    className="rounded-full bg-[#0f9b00] px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-[#0f9b00]/30 transition hover:bg-[#0a7000]"
                  >
                    Publicar Proyecto
                  </Link>
                )}
                <button onClick={() => signOut()} className="text-red-600 font-medium transition hover:text-red-700">
                  Salir
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-700 font-medium transition hover:text-[#0f9b00]">
                  Ingresar
                </Link>
                <Link
                  href="/register"
                  className="rounded-full border-2 border-[#0f9b00] bg-white px-6 py-2 text-sm font-bold text-[#0f9b00] transition hover:bg-[#eef8ed]"
                >
                  Registrate
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <section className="grid min-h-[calc(100vh-72px)] place-items-center px-6 py-16">
        <div className="w-full max-w-4xl rounded-[32px] border border-slate-200 bg-white/95 px-8 py-16 shadow-[0_28px_80px_rgba(15,23,42,0.08)]">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
              Contrata a los mejores <span className="text-[#14a800]">freelancers</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              La plataforma líder en trabajo remoto de Latinoamérica.
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register?role=client"
              className="inline-flex items-center justify-center rounded-full bg-[#0f9b00] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#0f9b00]/25 transition hover:bg-[#0a7000]"
            >
              Necesito contratar
            </Link>
            <Link
              href="/register?role=freelancer"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#0f9b00] bg-white px-8 py-4 text-base font-semibold text-[#0f9b00] transition hover:bg-[#eef8ed] hover:text-[#0b7000]"
            >
              Quiero trabajar
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}