"use client";

import { FormEvent, useState } from "react";
import { useSession } from "next-auth/react";

export default function NewProjectPage() {
  const { data: session, status } = useSession();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState(0);
  const [category, setCategory] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!session?.user?.id) {
      setError("Necesitas iniciar sesión para publicar un proyecto.");
      return;
    }

    if (!title.trim() || !description.trim() || budget <= 0 || !category.trim()) {
      setError("Completa todos los campos correctamente.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          budget: budget.toString(),
          category,
          clientId: session.user.id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No se pudo publicar el proyecto.");
      }

      setSuccess("Proyecto publicado correctamente.");
      setTitle("");
      setDescription("");
      setBudget(0);
      setCategory("");
    } catch (err) {
      setError((err as Error).message || "No se pudo publicar el proyecto. Intenta más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f3f6fb] py-10 px-4">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-950">Publicar proyecto</h1>
        <p className="mt-3 text-slate-600">Describe tu proyecto para recibir propuestas de freelancers calificados.</p>

        {status === "loading" ? (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">Comprobando sesión...</div>
        ) : !session ? (
          <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-700">
            Debes iniciar sesión para publicar un proyecto.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Título del proyecto</span>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                placeholder="Diseño de landing page"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Descripción</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="mt-3 h-32 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                placeholder="Explica brevemente el alcance del proyecto"
              />
            </label>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Presupuesto</span>
                <input
                  type="number"
                  min={1}
                  value={budget}
                  onChange={(event) => setBudget(Number(event.target.value))}
                  className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                  placeholder="1200"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Categoría</span>
                <input
                  type="text"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                  placeholder="Desarrollo Web"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#14a800] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#14a800]/20 transition hover:bg-[#0d7a00] disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? "Publicando..." : "Publicar proyecto"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
