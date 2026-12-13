export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs' || !process.env.CRM_STORAGE_DIR) return;
  const { repasarPendientes } = await import('./lib/pedidos');
  setInterval(() => { repasarPendientes().catch((e) => console.error('[repaso]', (e as Error).message)); }, 120_000).unref();
}
