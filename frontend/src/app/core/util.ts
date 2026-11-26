const DIAS: Record<string, string> = {
  MONDAY: 'Segunda', TUESDAY: 'Terça', WEDNESDAY: 'Quarta', THURSDAY: 'Quinta',
  FRIDAY: 'Sexta', SATURDAY: 'Sábado', SUNDAY: 'Domingo',
};
const NIVEIS: Record<string, string> = {
  INICIANTE: 'Iniciante', INTERMEDIARIO: 'Intermediário', AVANCADO: 'Avançado',
};
const STATUS: Record<string, string> = {
  ATIVA: 'Ativa', CANCELADA: 'Cancelada', CONCLUIDA: 'Concluída',
};

export const diaPt = (d: string) => DIAS[d] ?? d;
export const nivelPt = (n: string) => NIVEIS[n] ?? n;
export const statusPt = (s: string) => STATUS[s] ?? s;
export const horaCurta = (h: string) => (h ? h.slice(0, 5) : '');

// Data de hoje no formato yyyy-MM-dd (fuso local)
export function hojeIso(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}
