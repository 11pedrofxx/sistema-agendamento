import { Injectable } from '@angular/core';
import { Agendamento } from '../models/agendamento.model';

@Injectable({
  providedIn: 'root',
})
export class AgendamentoService {
  private proximoId = 3;

  private agendamentos: Agendamento[] = [
    {
      id: 1,
      cliente: 'Lucas Almeida',
      servico: 'Corte de cabelo',
      data: '2026-12-15',
      hora: '10:00',
      status: 'Confirmado',
    },
    {
      id: 2,
      cliente: 'Marina Souza',
      servico: 'Avaliação técnica',
      data: '2026-12-15',
      hora: '14:30',
      status: 'Confirmado',
    },
  ];

  listar(): Agendamento[] {
    return this.agendamentos;
  }

  adicionar(dados: Omit<Agendamento, 'id' | 'status'>): void {
    this.agendamentos.push({
      id: this.proximoId++,
      ...dados,
      status: 'Confirmado',
    });
  }

  alternarStatus(id: number): void {
    const item = this.agendamentos.find((a) => a.id === id);
    if (!item) return;
    item.status = item.status === 'Confirmado' ? 'Cancelado' : 'Confirmado';
  }
}