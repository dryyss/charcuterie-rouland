"use client";

import { useActionState } from "react";
import { subscribeSms } from "@/app/actions";

export function SmsForm() {
  const [state, action, pending] = useActionState(subscribeSms, null);
  if (state?.ok) return <p className="mt-5 text-white font-medium">{state.message}</p>;
  return (
    <form action={action} className="mt-5 max-w-md">
      <label htmlFor="sms-phone" className="block text-sm text-white/80 mb-1.5">Votre numéro de mobile</label>
      <div className="flex gap-2">
        <input id="sms-phone" name="phone" type="tel" inputMode="tel" required placeholder="06 12 34 56 78" className="champ !text-marine" />
        <button disabled={pending} className="btn btn-rouge shrink-0">M&apos;inscrire</button>
      </div>
      <label className="flex gap-2 items-start mt-3 text-xs text-white/70">
        <input type="checkbox" name="consent" required className="mt-0.5" />
        J&apos;accepte de recevoir des SMS de la Charcuterie Rouland. Désinscription possible à tout moment.
      </label>
      {state && !state.ok && <p role="alert" className="mt-2 text-sm text-red-300">{state.message}</p>}
    </form>
  );
}
