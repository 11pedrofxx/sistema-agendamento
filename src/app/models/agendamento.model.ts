export interface Agendamento {
  id: number;
  cliente: string;
  servico: string;
  data: string;
  hora: string;
  status: 'Confirmado' | 'Cancelado';
}