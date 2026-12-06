"use client";

import { useActionState } from "react";
import { requestCatering } from "@/app/actions";

export function CateringForm() {
  const [state, action, pending] = useActionState(requestCatering, null);
  if (state?.ok) {
    return <div className="bg-jambon-pale rounded-[4px] p-10"><p className="enseigne uppercase text-2xl">Merci !</p><p className="text-gris mt-2">{state.message}</p></div>;
  }
  const field = "block text-sm font-medium mb-1.5";
  return (
    <form action={action} className="bg-jambon-pale rounded-[4px] p-6 md:p-8 grid gap-4">
      <div><label htmlFor="name" className={field}>Nom</label><input id="name" name="name" required className="champ" /></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="phone" className={field}>Téléphone</label><input id="phone" name="phone" type="tel" required className="champ" /></div>
        <div><label htmlFor="email" className={field}>Email</label><input id="email" name="email" type="email" required className="champ" /></div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="eventDate" className={field}>Date de l&apos;événement</label><input id="eventDate" name="eventDate" type="date" required className="champ" /></div>
        <div><label htmlFor="guests" className={field}>Nombre de personnes</label><input id="guests" name="guests" type="number" min={1} required className="champ" /></div>
      </div>
      <div><label htmlFor="message" className={field}>Votre besoin</label><textarea id="message" name="message" rows={5} required className="champ" placeholder="Ex. buffet froid pour 30 personnes, samedi midi" /></div>
      {state && !state.ok && <p role="alert" className="text-rouge text-sm">{state.message}</p>}
      <button disabled={pending} className="btn btn-rouge">{pending ? "Envoi…" : "Envoyer ma demande"}</button>
    </form>
  );
}
