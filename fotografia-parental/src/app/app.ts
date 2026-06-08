import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/component/navbar/navbar'; // Importamos el menú

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent], // <-- ¡Asegúrate de que estén los dos aquí dentro!
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'fotografia-parental';
}