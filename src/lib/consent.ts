"use client";

import { useSyncExternalStore } from "react";

/**
 * Escolha do visitante sobre cookies de publicidade, guardada no próprio navegador. O Meta Pixel
 * fica ligado até a pessoa recusar ("denied"); os sinais de anúncio do Google só com "granted".
 * O Google Analytics não depende dela.
 * "pending": valor no servidor, antes de saber a escolha; "unset": ninguém escolheu ainda.
 */
export type Consent = "pending" | "unset" | "granted" | "denied";

// A mesma chave é lida no script inline do Google Analytics (src/components/Tracking.tsx).
export const CONSENT_STORAGE_KEY = "taipei-consent";
const CHANGE_EVENT = "taipei-consent-change";

// Reserva para quando o armazenamento está bloqueado: vale só nesta visita.
let memory: "granted" | "denied" | null = null;
let panelOpen = false;

function read(): Consent {
  try {
    const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    // Modo privado ou armazenamento bloqueado.
  }
  return memory ?? "unset";
}

function subscribe(notify: () => void) {
  window.addEventListener(CHANGE_EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(CHANGE_EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

export function setConsent(choice: "granted" | "denied") {
  memory = choice;
  panelOpen = false;
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Sem armazenamento, a escolha não persiste entre visitas.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Reabre o aviso para o visitante rever a escolha. */
export function openConsentPanel() {
  panelOpen = true;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, read, () => "pending");
}

export function useConsentPanel(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => panelOpen,
    () => false,
  );
}
