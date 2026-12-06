"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export default function AdminLogin() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <div className="mx-auto max-w-sm px-5 py-20">
      <h1 className="enseigne uppercase text-3xl">Espace gérant</h1>
      <form action={action} className="mt-8 grid gap-4">
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1.5">Mot de passe</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="champ" />
        </div>
        {state && !state.ok && <p role="alert" className="text-rouge text-sm">{state.message}</p>}
        <button disabled={pending} className="btn btn-rouge">Se connecter</button>
      </form>
    </div>
  );
}
