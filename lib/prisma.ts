import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/*
- globalForPrisma: Gives TypeScript a type for our globally stored Prisma instance.
- globalForPrisma.prisma ??: Reuses an existing instance if available.
- new PrismaClient(): Creates an instance if one doesn't exist.
- NODE_ENV !== "production": Stores the instance globally during development.
*/
