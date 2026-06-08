import { Component } from '@angular/core';

@Component({
  selector: 'app-galeria-cliente',
  standalone: true,
  imports: [],
  templateUrl: './galeria-cliente.html',
  styleUrl: './galeria-cliente.css'
})
export class GaleriaClienteComponent {

  downloadAll() {
    alert('Preparando descarga en alta resolución de todas tus fotografías en un archivo comprimido...');
  }

  toggleFavorite(photoId: number) {
    alert(`Estado de selección modificado para la fotografía #${photoId}`);
  }
}