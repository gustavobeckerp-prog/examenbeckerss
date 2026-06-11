import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const databaseUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "Prisma database URL is not defined. Set DIRECT_URL or DATABASE_URL in your environment."
  );
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: {
      provider: "postgres",
      url: databaseUrl,
    },
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
