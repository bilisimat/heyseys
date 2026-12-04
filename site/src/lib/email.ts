/** Basit e-posta kontrolü: boşluksuz, tek @, noktalı alan adı. */
export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}
