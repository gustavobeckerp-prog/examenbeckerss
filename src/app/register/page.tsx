"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

const validateEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Introduce un correo válido.");
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Error al crear la cuenta. Intenta de nuevo.");
        setIsSubmitting(false);
        return;
      }

      setSuccess("Cuenta creada correctamente. Redirigiendo al inicio...");
      setError(null);
      setTimeout(() => {
        signIn("credentials", { email, password, redirect: true, callbackUrl: "/" });
      }, 1200);
    } catch (error) {
      setError("Error de conexión. Intenta de nuevo más tarde.");
      setIsSubmitting(false);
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
                  Únete hoy
                </div>
                <h1 className="mt-10 text-4xl font-extrabold leading-tight">
                  Crea tu cuenta profesional
                </h1>
                <p className="mt-6 max-w-[22rem] text-base leading-7 text-white/80">
                  Regístrate y empieza a gestionar proyectos, enviar propuestas y conectar con clientes o freelancers.
                </p>
              </div>

              <div className="mt-10 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.24em] text-white/70">¿Ya tienes cuenta?</p>
                <p className="mt-3 text-lg font-semibold text-white">Inicia sesión rápidamente.</p>
                <Link href="/login" className="mt-6 inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                  Ir a login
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
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2a95ff]">Registro rápido</p>
                  <h2 className="mt-3 text-3xl font-bold text-gray-950">Crea tu cuenta gratis</h2>
                </div>
                <div className="rounded-3xl bg-[#eef5ff] px-4 py-2 text-sm font-medium text-[#1e4d99]">
                  0% completado
                </div>
              </div>

              <div className="space-y-6 rounded-[32px] border border-slate-200 bg-slate-50 p-8 shadow-sm">
                {error ? (
                  <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                ) : null}
                {success ? (
                  <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {success}
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Nombre completo</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-[#2a95ff] focus:ring-4 focus:ring-[#2a95ff]/10"
                      placeholder="Tu nombre"
                    />
                  </label>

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
                      placeholder="Mínimo 8 caracteres"
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Confirmar contraseña</span>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-5 py-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-[#2a95ff] focus:ring-4 focus:ring-[#2a95ff]/10"
                      placeholder="Repite tu contraseña"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#2a95ff] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#2a95ff]/20 transition hover:bg-[#1c74d6] disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
                  </button>
                </form>

                <p className="text-sm text-slate-500">
                  Al crear una cuenta aceptas nuestros términos y condiciones.
                </p>
              </div>

              <div className="mt-10 grid gap-4 rounded-[32px] border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">
                <p className="font-semibold text-slate-900">Beneficios</p>
                <ul className="space-y-3 pl-5 list-disc text-slate-600">
                  <li>Publica proyectos y recibe propuestas.</li>
                  <li>Accede a un perfil profesional atractivo.</li>
                  <li>Gestiona tus contrataciones directamente.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
