import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { AutorizadoComponent } from '../../../seguridad/autorizado/autorizado.component';
import { SeguridadService } from '../../../seguridad/seguridad.service';

@Component({
  selector: 'app-menu', //Nombre del componente
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterLink, AutorizadoComponent], //Importaciones de otros componentes
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  seguridadService = inject(SeguridadService)
}
