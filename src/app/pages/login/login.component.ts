import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MembroApiService } from '../../services/membro-api.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <section class="page">
      <div class="card">
        <h1>Quero participar</h1>
        <p>Informe seu nome e celular com DDD.</p>
        <form class="form" #form="ngForm" (ngSubmit)="cadastrar()">
          <label for="nome">Nome</label>
          <input id="nome" name="nome" type="text" autocomplete="name"
                 [(ngModel)]="nome" required maxlength="120" />
          <label for="celular">Celular</label>
          <input id="celular" name="celular" type="tel" autocomplete="tel-national"
                 [(ngModel)]="celular" required maxlength="30"
                 placeholder="(85) 99999-9999" aria-describedby="login-status" />
          <button type="submit" [disabled]="form.invalid || !nome.trim() || enviando">Cadastrar</button>
        </form>
        <p id="login-status" role="status">{{ feedback }}</p>
      </div>
    </section>
  `,
  styleUrl: '../admin-login/admin-login.component.scss'
})
export class LoginComponent {
  nome = '';
  celular = '';
  feedback = '';
  enviando = false;

  constructor(private readonly membroApi: MembroApiService) {}

  cadastrar(): void {
    if (this.enviando || !this.nome.trim() || !this.celular.trim()) return;

    this.enviando = true;
    this.feedback = '';
    this.membroApi.cadastrarMembro(this.nome.trim(), this.celular).subscribe({
      next: ({ message }) => {
        this.feedback = message;
        this.nome = '';
        this.celular = '';
        this.enviando = false;
      },
      error: ({ status }) => {
        this.feedback = status === 400
          ? 'Informe um nome de até 120 caracteres e um celular válido com DDD.'
          : 'Não foi possível concluir o cadastro. Tente novamente.';
        this.enviando = false;
      }
    });
  }
}
