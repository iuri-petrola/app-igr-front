import { MembroApiService, MembroItem } from '../../services/membro-api.service';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
@Component({
  selector: 'app-admin-membros',
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-membros.component.html',
  styleUrls: ['./admin-membros.component.scss']
})
export class AdminMembrosComponent implements OnInit {
  membros: MembroItem[] = [];
  membroForm = { nome: '', celular: '', email: '' };
  feedbackMembro = '';
  erroMembro = false;

  constructor(
    private readonly membroApi: MembroApiService,
    private readonly authService: AdminAuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.carregarMembros();
  }

  salvarMembro(): void {
    if (!this.membroForm.nome.trim() || !this.membroForm.celular.trim()) {
      this.mostrarFeedbackMembro('Preencha o nome e o celular.', true);
      return;
    }

    this.membroApi.cadastrarMembroAdmin({
      nome: this.membroForm.nome.trim(),
      celular: this.membroForm.celular.trim(),
      email: this.membroForm.email.trim()
    }).subscribe({
      next: () => {
        this.membroForm = { nome: '', celular: '', email: '' };
        this.mostrarFeedbackMembro('Membro cadastrado com sucesso.', false);
        this.carregarMembros();
      },
      error: (response: HttpErrorResponse) => {
        this.mostrarFeedbackMembro(response.error?.error || 'Erro ao cadastrar membro.', true);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  private carregarMembros(): void {
    this.membroApi.listarMembrosAdmin().subscribe({
      next: (membros) => (this.membros = membros),
      error: () => this.mostrarFeedbackMembro('Erro ao carregar membros.', true)
    });
  }

  private mostrarFeedbackMembro(mensagem: string, erro: boolean): void {
    this.feedbackMembro = mensagem;
    this.erroMembro = erro;
  }
}
