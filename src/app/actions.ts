"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addCateringRequest, addSmsSubscriber, updateOrderStatus } from "@/lib/data";
import { SESSION_COOKIE, createSession, verifySession } from "@/lib/auth";

export type FormState = { ok: boolean; message: string } | null;

const phoneSchema = z.string().trim().regex(/^(\+33|0)[1-9](\s?\d{2}){4}$/, "Numéro de téléphone invalide");

export async function subscribeSms(_: FormState, data: FormData): Promise<FormState> {
  const parsed = z
    .object({ phone: phoneSchema, consent: z.literal("on", { message: "Merci de cocher la case d'accord" }) })
    .safeParse(Object.fromEntries(data));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  const phone = parsed.data.phone.replace(/\s/g, "");
  await addSmsSubscriber(phone);
  return { ok: true, message: "C'est noté, vous serez prévenu." };
}

export async function requestCatering(_: FormState, data: FormData): Promise<FormState> {
  const parsed = z
    .object({
      name: z.string().trim().min(2, "Indiquez votre nom"),
      phone: phoneSchema,
      email: z.email("Email invalide"),
      eventDate: z.string().min(1, "Indiquez la date de l'événement"),
      guests: z.coerce.number().int().min(1, "Nombre de personnes invalide"),
      message: z.string().trim().min(5, "Décrivez votre besoin en quelques mots"),
    })
    .safeParse(Object.fromEntries(data));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  await addCateringRequest(parsed.data);
  return { ok: true, message: "Demande envoyée. Nous vous rappelons rapidement avec un devis." };
}

export async function login(_: FormState, data: FormData): Promise<FormState> {
  const pwd = String(data.get("password") ?? "");
  if (!process.env.ADMIN_PASSWORD || pwd !== process.env.ADMIN_PASSWORD) {
    return { ok: false, message: "Mot de passe incorrect." };
  }
  (await cookies()).set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin/commandes");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin");
}

const STATUSES = ["PENDING", "PAID", "READY", "PICKED_UP", "CANCELLED"] as const;

export async function setOrderStatus(data: FormData) {
  if (!(await verifySession((await cookies()).get(SESSION_COOKIE)?.value))) redirect("/admin");
  const id = String(data.get("id"));
  const status = z.enum(STATUSES).parse(data.get("status"));
  await updateOrderStatus(id, status);
  revalidatePath("/admin/commandes");
}
