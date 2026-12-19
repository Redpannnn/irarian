import path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSQL } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createDb(): PrismaClient {
  // Mode produksi (Vercel): filesystem serverless itu read-only, jadi SQLite
  // file gak bisa dipakai. Kalau env TURSO_DATABASE_URL diset (Turso = SQLite
  // kompatibel, gratis), pakai driver adapter libsql.
  const tursoUrl = process.env.TURSO_DATABASE_URL;
  if (tursoUrl) {
    const adapter = new PrismaLibSQL({
      url: tursoUrl,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
    return new PrismaClient({ adapter });
  }

  // Mode lokal/dev: SQLite file di folder db/. Path dihitung dari root project
  // (bukan env absolut) biar portable di mesin mana pun.
  const dbFile = path.join(process.cwd(), "db", "custom.db").replace(/\\/g, "/");
  return new PrismaClient({
    log: ["query"],
    datasourceUrl: `file:${dbFile}`,
  });
}

export const db = globalForPrisma.prisma ?? createDb();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
