import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import {
  EventoApiService,
  EventoItem,
  eventoAberto,
  aceitaInscricoes
} from '../../services/evento-api.service';

@Component({
  selector: 'app-admin-eventos',
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-eventos.component.html',
  styleUrls: ['./admin-eventos.component.scss']
})
export class AdminEventosComponent implements OnInit, OnDestroy {
  eventos: EventoItem[] = [];
  readonly eventoAberto = eventoAberto;
  readonly aceitaInscricoes = aceitaInscricoes;
  readonly cancelando = new Set<number>();
  eventoParaCancelar: EventoItem | null = null;
  feedbackCancelamento = '';
  private timerCancelamento?: ReturnType<typeof setTimeout>;

  abrirConfirmacao(evento: EventoItem, dialog: HTMLDialogElement): void {
    if (!eventoAberto(evento) || this.cancelando.has(evento.id)) return;
    this.eventoParaCancelar = evento;
    dialog.showModal();
  }

  confirmarCancelamento(dialog: HTMLDialogElement): void {
    const evento = this.eventoParaCancelar;
    dialog.close();
    if (!evento || !eventoAberto(evento) || this.cancelando.has(evento.id)) return;

    this.cancelando.add(evento.id);
    this.eventoApi.cancelarEvento(evento.id).subscribe({
      next: () => {
        evento.status = 'CANCELADO';
        this.cancelando.delete(evento.id);
        clearTimeout(this.timerCancelamento);
        this.feedbackCancelamento = 'Evento cancelado.';
        this.timerCancelamento = setTimeout(() => (this.feedbackCancelamento = ''), 5000);
      },
      error: (response: HttpErrorResponse) => {
        this.cancelando.delete(evento.id);
        this.mostrarFeedbackEvento(response.error?.error || 'Não foi possível cancelar o evento.', true);
      }
    });
  }
  eventoForm = { titulo: '', descricao: '', local: '', dataEvento: '' };
  feedbackEvento = '';
  erroEvento = false;
  feedbackLink = '';

  constructor(
    private readonly eventoApi: EventoApiService,
    private readonly authService: AdminAuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarEventos();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timerCancelamento);
  }

  salvarEvento(): void {
    if (!this.eventoForm.titulo.trim() || !this.eventoForm.dataEvento) {
      this.mostrarFeedbackEvento('Preencha o título e a data do evento.', true);
      return;
    }

    this.eventoApi.createEvento({
      titulo: this.eventoForm.titulo.trim(),
      descricao: this.eventoForm.descricao.trim(),
      local: this.eventoForm.local.trim(),
      dataEvento: new Date(this.eventoForm.dataEvento).toISOString()
    }).subscribe({
      next: () => {
        this.eventoForm = { titulo: '', descricao: '', local: '', dataEvento: '' };
        this.mostrarFeedbackEvento('Evento criado e formulário de inscrição publicado.', false);
        this.carregarEventos();
      },
      error: (response: HttpErrorResponse) => {
        this.mostrarFeedbackEvento(response.error?.error || 'Erro ao criar evento.', true);
      }
    });
  }

  async copiarLinkEvento(evento: EventoItem): Promise<void> {
    if (!evento.linkInscricao) {
      return;
    }

    try {
      await navigator.clipboard.writeText(evento.linkInscricao);
      this.feedbackLink = `Link de ${evento.titulo} copiado.`;
    } catch (_error) {
      this.feedbackLink = 'Não foi possível copiar o link.';
    }
  }

  compartilharEvento(evento: EventoItem): void {
    if (!evento.linkInscricao) {
      return;
    }

    const mensagem = [
      `Inscrições para o evento ${evento.titulo}.`,
      'Abra o link e informe os nomes dos participantes:',
      evento.linkInscricao
    ].join('\n');

    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, '_blank', 'noopener');
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  private carregarEventos(): void {
    this.eventoApi.getEventosAdmin().subscribe({
      next: (eventos) => (this.eventos = eventos),
      error: () => this.mostrarFeedbackEvento('Erro ao carregar eventos.', true)
    });
  }

  private mostrarFeedbackEvento(mensagem: string, erro: boolean): void {
    this.feedbackEvento = mensagem;
    this.erroEvento = erro;
  }


}
