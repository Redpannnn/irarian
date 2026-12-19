import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const weddingRsvpSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(80),
  attendance: z.enum(["hadir", "tidak_hadir", "ragu"]),
  guests: z.coerce.number().int().min(0).max(10).default(1),
  message: z.string().trim().max(500).default(""),
});

type WeddingRsvpInput = z.infer<typeof weddingRsvpSchema>;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  }

  const parsed = weddingRsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Data tidak valid", details: z.flattenError(parsed.error) },
      { status: 400 },
    );
  }

  const { name, attendance, guests, message } = parsed.data as WeddingRsvpInput;

  // Tamu yang tidak hadir tidak membawa pendamping.
  const finalGuests = attendance === "tidak_hadir" ? 0 : guests;

  try {
    const created = await db.weddingRsvp.create({
      data: { name, attendance, guests: finalGuests, message },
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (error) {
    console.error("[RSVP] Gagal menyimpan konfirmasi:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan konfirmasi" },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const rows = await db.weddingRsvp.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error("[RSVP] Gagal memuat ucapan:", error);
    return NextResponse.json({ error: "Gagal memuat ucapan" }, { status: 500 });
  }
}
