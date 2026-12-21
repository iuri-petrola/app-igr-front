import { Routes } from '@angular/router';
import { KoynoniaComponent } from './pages/koynonia/koynonia.component';
import { PossoOrarPorVoceComponent } from './pages/posso-orar-por-voce/posso-orar-por-voce.component';
import { PedidosComponent } from './pages/pedidos/pedidos.component';
import { FotosComponent } from './pages/fotos/fotos.component';
import { SobreNosComponent } from './pages/sobre-nos/sobre-nos.component';
import { ProgramacaoComponent } from './pages/programacao/programacao.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AdminMidiasComponent } from './pages/admin-midias/admin-midias.component';
import { AdminPedidosComponent } from './pages/admin-pedidos/admin-pedidos.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminMembrosComponent } from './pages/admin-membros/admin-membros.component';
import { AdminEventosComponent } from './pages/admin-eventos/admin-eventos.component';
import { EventosComponent } from './pages/eventos/eventos.component';
import { InscricaoEventoComponent } from './pages/inscricao-evento/inscricao-evento.component';
import { adminAuthGuard } from './guards/admin-auth.guard';
import { adminRedirectGuard } from './guards/admin-redirect.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'koynonia', component: KoynoniaComponent },
  { path: 'posso-orar-por-voce', component: PossoOrarPorVoceComponent },
  { path: 'pedido-de-oracao', component: PedidosComponent },
  { path: 'pedidos', redirectTo: 'pedido-de-oracao', pathMatch: 'full' },
  {
    path: 'posso-orar-por-voce/fotos',
    component: FotosComponent,
    data: { ministerio: 'posso-orar-por-voce', ministerioNome: 'Posso Orar por Você' }
  },
  {
    path: 'koynonia/fotos',
    component: FotosComponent,
    data: { ministerio: 'koynonia', ministerioNome: 'Koynonia' }
  },
  {
    path: 'fotos',
    component: FotosComponent,
    data: { ministerio: 'geral', ministerioNome: 'Geral' }
  },
  { path: 'sobre-nos', component: SobreNosComponent },
  { path: 'programacao', component: ProgramacaoComponent },
  { path: 'bio', redirectTo: '/sobre-nos', pathMatch: 'full' },
  { path: 'contato', redirectTo: '/sobre-nos#contato', pathMatch: 'full' },
  { path: 'eventos', component: EventosComponent },
  { path: 'eventos/:id/inscricao', component: InscricaoEventoComponent },
  { path: 'admin', canActivate: [adminRedirectGuard], pathMatch: 'full', children: [] },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/midias', component: AdminMidiasComponent, canActivate: [adminAuthGuard] },
  { path: 'admin/pedidos', component: AdminPedidosComponent, canActivate: [adminAuthGuard] },
  { path: 'admin/membros', component: AdminMembrosComponent, canActivate: [adminAuthGuard] },
  { path: 'admin/eventos', component: AdminEventosComponent, canActivate: [adminAuthGuard] },
  { path: '**', component: NotFoundComponent }
];
