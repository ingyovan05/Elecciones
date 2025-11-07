export function generoLabel(code?: string | null): string {
  const v = (code ?? '').toString().trim().toUpperCase();
  switch (v) {
    case 'M': return 'Masculino';
    case 'F': return 'Femenino';
    case 'O': return 'Otro';
    default: return code ?? '';
  }
}
