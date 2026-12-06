import { PrismaClient } from "@prisma/client";

// Client créé seulement au premier usage, pour que le mode démo (sans base) ne charge jamais Prisma.
const g = globalThis as unknown as { prisma?: PrismaClient };

function client() {
  return (g.prisma ??= new PrismaClient());
}

export const db = new Proxy({} as PrismaClient, {
  get: (_t, prop) => Reflect.get(client(), prop),
});
