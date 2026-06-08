import { Component } from '@angular/core';

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'

})
export class ReservaComponent {

  // Función temporal para capturar el envío del formulario
  onSubmit(event: Event) {
    event.preventDefault();
    alert('¡Solicitud recibida! Muy pronto conectaremos este formulario con la base de datos de tu Core API.');
  }
}