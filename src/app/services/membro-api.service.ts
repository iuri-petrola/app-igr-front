import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type MembroItem = {
  id: number;
  nome: string;
  celular: string;
  email: string | null;
};

export type MembroResumo = Pick<MembroItem, 'id' | 'nome'>;

@Injectable({ providedIn: 'root' })
export class MembroApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  cadastrarMembro(nome: string, celular: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${environment.apiBaseUrl}/membros`, { nome, celular });
  }

  listarMembrosAdmin(): Observable<MembroItem[]> {
    return this.http.get<MembroItem[]>(`${this.baseUrl}/admin/membros`);
  }

  cadastrarMembroAdmin(payload: { nome: string; celular: string; email: string }): Observable<MembroItem> {
    return this.http.post<MembroItem>(`${this.baseUrl}/admin/membros`, payload);
  }

  buscarMembros(nome: string): Observable<MembroResumo[]> {
    return this.http.get<MembroResumo[]>(`${this.baseUrl}/membros/busca?nome=${encodeURIComponent(nome)}`);
  }
}
