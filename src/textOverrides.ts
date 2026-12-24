import { readAdminDraft } from './adminDraft';
let values: Record<string, string> = {};

export function textOverride(id: string, original: string): string {
  return Object.prototype.hasOwnProperty.call(values, id) ? values[id] : original;
}

export async function loadTextOverrides(): Promise<void> {
  try {
    const response = await fetch('./text-overrides.json', { cache: 'no-store' });
    if (response.ok) values = await response.json();
  } catch { /* Les textes d’origine restent disponibles hors connexion. */ }
  const draft = await readAdminDraft();
  if (draft?.texts) values = draft.texts;
}
