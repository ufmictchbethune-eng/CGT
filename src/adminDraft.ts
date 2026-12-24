export interface AdminDraft {
  data?: Record<string, any>;
  app?: Record<string, any>;
  texts?: Record<string, string>;
  media?: { name: string; url: string }[];
}
declare global {
  interface Window { CgtDraftStore?: { read(): Promise<AdminDraft | undefined>; write(value: AdminDraft): Promise<unknown> } }
}
let draft: Promise<AdminDraft | undefined> | undefined;
export function readAdminDraft(): Promise<AdminDraft | undefined> {
  if (!new URLSearchParams(location.search).has('apercu-admin')) return Promise.resolve(undefined);
  return draft ||= window.CgtDraftStore?.read().catch(() => undefined) || Promise.resolve(undefined);
}
