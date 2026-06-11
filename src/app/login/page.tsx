"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

const validateEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Introduce un correo electrónico válido.");
      return;
    }

    setIsSubmitting(true);

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setIsSubmitting(false);

    if (result?.error) {
      setError("Email o contraseña incorrectos. Intenta de nuevo.");
      return;
    }

    if (result?.ok) {
      window.location.href = "/";
    }
  }

  return (
    <main className="min-h-screen bg-[#f3f6fb] text-gray-900 flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-6xl rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-black/5 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr]">
          <aside className="bg-gradient-to-br from-[#5b3be7] to-[#2a95ff] p-10 text-white relative">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/90 shadow-sm">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ffd24d]" />
                  Inicio de sesión premium
                </div>
                <h1 className="mt-10 text-4xl font-extrabold leading-tight">
                  Bienvenido de vuelta
                </h1>
                <p className="mt-6 max-w-[22rem] text-base leading-7 text-white/80">
                  Ingresa tus credenciales para acceder a tu cuenta y comenzar a gestionar tus proyectos de forma profesional.
                </p>
              </div>

              <div className="mt-10 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/70">¿No tienes cuenta?</p>
                <p className="mt-3 text-lg font-semibold text-white">Regístrate ahora y empieza a postular.</p>
                <Link href="/register" className="mt-6 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                  Crear cuenta
                </Link>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-20 top-10 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-8 left-6 h-24 w-24 rounded-full bg-white/10 blur-3xl" />
          </aside>

          <section className="px-8 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-16">
            <div className="max-w-xl">
              <div className="mb-8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2a95ff]">Acceso seguro</p>
                  <h2 className="mt-3 text-3xl font-bold text-gray-950">Iniciar sesión</h2>
                </div>
                <div className="rounded-3xl bg-[#eef5ff] px-4 py-2 text-sm font-medium text-[#1e4d99]">
                  50% completo
                </div>
              </div>

              <div className="space-y-6 rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-sm">
                {error ? (
                  <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                    Ingresa tu correo y contraseña para continuar.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Correo electrónico</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-[#2a95ff] focus:ring-4 focus:ring-[#2a95ff]/10"
                      placeholder="ejemplo@correo.com"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Contraseña</span>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-[#2a95ff] focus:ring-4 focus:ring-[#2a95ff]/10"
                      placeholder="Tu contraseña"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#2a95ff] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#2a95ff]/20 transition hover:bg-[#1c74d6] disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {isSubmitting ? "Iniciando sesión..." : "Ingresar"}
                  </button>
                </form>

                <div className="flex items-center justify-between gap-2 text-sm text-slate-500">
                  <span>¿Olvidaste tu contraseña?</span>
                  <Link href="/register" className="font-semibold text-[#2a95ff] hover:text-[#155cb8]">
                    Regístrate
                  </Link>
                </div>
              </div>

              <div className="mt-10 grid gap-4 rounded-[32px] border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
                <p className="font-semibold text-slate-900">Lo que obtienes</p>
                <ul className="space-y-3 pl-5 list-disc text-slate-600">
                  <li>Accede rápidamente a tus proyectos.</li>
                  <li>Gestiona propuestas y freelancers.</li>
                  <li>Interfaz limpia y fácil de usar.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
