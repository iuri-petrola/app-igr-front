import { MembroItem } from './membro-api.service';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export type EventoItem = {
  id: number;
  titulo: string;
  descricao: string | null;
  local: string | null;
  dataEvento: string;
  canceladoEm: string | null;
  status: 'ABERTO' | 'REALIZADO' | 'CANCELADO';
  _count?: { inscricoes: number };
  inscricoes?: Array<{ nome: string }>;
  linkInscricao?: string;
};

export type InscricaoEventoItem = {
  id: number;
  nome: string;
  createdAt: string;
  usuario: MembroItem | null;
};

@Injectable({ providedIn: 'root' })
export class EventoApiService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  getEventos(): Observable<EventoItem[]> {
    return this.http.get<EventoItem[]>(`${this.baseUrl}/eventos`);
  }

  getEvento(id: number): Observable<EventoItem> {
    return this.http.get<EventoItem>(`${this.baseUrl}/eventos/${id}`);
  }

  inscrever(
    id: number,
    participantes: Array<{ nome: string; usuarioId: number | null }>
  ): Observable<{ message: string; quantidade: number; duplicadas: number }> {
    return this.http.post<{ message: string; quantidade: number; duplicadas: number }>(
      `${this.baseUrl}/eventos/${id}/inscricoes`,
      { participantes }
    );
  }

  getEventosAdmin(): Observable<EventoItem[]> {
    return this.http.get<EventoItem[]>(`${this.baseUrl}/admin/eventos`);
  }

  createEvento(payload: {
    titulo: string;
    descricao: string;
    local: string;
    dataEvento: string;
  }): Observable<EventoItem> {
    return this.http.post<EventoItem>(`${this.baseUrl}/admin/eventos`, payload);
  }

  cancelarEvento(id: number): Observable<void> {
    return this.http.patch<void>(`${this.baseUrl}/admin/eventos/${id}/cancelamento`, {});
  }

  getInscricoesEvento(eventoId: number): Observable<InscricaoEventoItem[]> {
    return this.http.get<InscricaoEventoItem[]>(`${this.baseUrl}/admin/eventos/${eventoId}/inscricoes`);
  }

}

export function eventoAberto(evento: EventoItem): boolean {
  return evento.status === 'ABERTO';
}

export function aceitaInscricoes(evento: EventoItem): boolean {
  return eventoAberto(evento);
}
