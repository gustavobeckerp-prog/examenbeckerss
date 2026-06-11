"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function SendProposalPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [amount, setAmount] = useState(0);
  const [coverLetter, setCoverLetter] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!session?.user?.id) {
      setError("Debes estar logueado para enviar una propuesta.");
      return;
    }

    if (amount <= 0) {
      setError("Introduce un monto válido.");
      return;
    }

    if (!coverLetter.trim()) {
      setError("Agrega una carta de presentación para la propuesta.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/proposals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: params.id,
          freelancerId: session.user.id,
          amount,
          coverLetter,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No se pudo enviar la propuesta.");
      }

      setSuccess("Propuesta enviada correctamente.");
      setTimeout(() => router.push(`/dashboard/projects/${params.id}`), 1200);
    } catch (err) {
      setError((err as Error).message || "No se pudo enviar la propuesta. Intenta más tarde.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f3f6fb] py-10 px-4">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-950">Enviar propuesta</h1>
        <p className="mt-3 text-slate-600">Propón un presupuesto al cliente y demuestra por qué eres la mejor opción.</p>

        {status === "loading" ? (
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">Verificando sesión...</div>
        ) : !session ? (
          <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-700">
            Necesitas iniciar sesión para enviar una propuesta.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
            {success && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Monto de la propuesta</span>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
                className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                placeholder="Escribe tu oferta"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Carta de presentación</span>
              <textarea
                value={coverLetter}
                onChange={(event) => setCoverLetter(event.target.value)}
                className="mt-3 h-28 w-full rounded-3xl border border-slate-300 bg-slate-50 px-5 py-4 text-base text-slate-900 outline-none transition focus:border-[#14a800] focus:ring-4 focus:ring-[#14a800]/10"
                placeholder="Explica por qué eres la mejor opción para este proyecto"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#14a800] px-6 py-4 text-base font-semibold text-white shadow-lg shadow-[#14a800]/20 transition hover:bg-[#0d7a00] disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isSubmitting ? "Enviando..." : "Enviar propuesta"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
