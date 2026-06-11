import { NextRequest, NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3002";

export async function GET(req: NextRequest) {
  try {
    const response = await fetch(`${API_BASE}/projects`, {
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      return NextResponse.json({ message: "Error al obtener proyectos." }, { status: response.status });
    }

    const projects = await response.json();
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ message: "No se pudo conectar con el backend." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const response = await fetch(`${API_BASE}/projects/publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    return NextResponse.json({ message: "No se pudo publicar el proyecto." }, { status: 500 });
  }
}
