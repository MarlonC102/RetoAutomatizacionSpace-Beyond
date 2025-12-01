export function ensureValidPuertoRicoPhone(phone: string): void {
  const trimmed = (phone ?? '').trim();
  const ok = /^\+1787\d{7}$/.test(trimmed);
  if (!ok) {
    throw new Error(`Invalid phone "${phone}". Expected format: +1787XXXXXXX (7 digits after +1787)`);
  }
}
