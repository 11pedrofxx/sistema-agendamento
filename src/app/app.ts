import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgendamentoService } from './services/agendamento.service';
import { Agendamento } from './models/agendamento.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly agendamentoService = inject(AgendamentoService);

  cliente = '';
  servico = '';
  data = '';
  hora = '';
  mensagemErro = '';

  get agendamentos(): Agendamento[] {
    return this.agendamentoService.listar();
  }

  adicionarAgendamento(): void {
    const clienteLimpo = this.cliente.trim();
    const servicoLimpo = this.servico.trim();

    if (!clienteLimpo || !servicoLimpo || !this.data || !this.hora) {
      this.mensagemErro = 'Preencha cliente, serviço, data e horário.';
      return;
    }

    this.mensagemErro = '';
    this.agendamentoService.adicionar({
      cliente: clienteLimpo,
      servico: servicoLimpo,
      data: this.data,
      hora: this.hora,
    });

    this.cliente = '';
    this.servico = '';
    this.data = '';
    this.hora = '';
  }

  alternarStatus(id: number): void {
    this.agendamentoService.alternarStatus(id);
  }
}