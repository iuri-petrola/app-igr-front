import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MembroApiService } from '../../services/membro-api.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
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
        if (status === 409) {
          this.feedback = 'Este celular já está cadastrado.';
        } else if (status === 400) {
          this.feedback = 'Informe um nome de até 120 caracteres e um celular válido com DDD.';
        } else {
          this.feedback = 'Não foi possível concluir o cadastro. Tente novamente.';
        }
        this.enviando = false;
      }
    });
  }
}
