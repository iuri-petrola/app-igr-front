import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContatoComponent } from '../contato/contato.component';

@Component({
    selector: 'app-sobre-nos',
    imports: [RouterLink, ContatoComponent],
    templateUrl: './sobre-nos.component.html',
    styleUrls: ['./sobre-nos.component.scss']
})
export class SobreNosComponent {}
