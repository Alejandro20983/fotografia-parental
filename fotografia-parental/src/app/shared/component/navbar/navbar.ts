import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Importar para los enlaces

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule], // Añadir aquí
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {}