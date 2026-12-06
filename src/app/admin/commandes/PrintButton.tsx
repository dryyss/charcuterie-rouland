"use client";

export function PrintButton() {
  return <button onClick={() => window.print()} className="btn btn-rouge !py-2 text-sm">Imprimer la liste</button>;
}
