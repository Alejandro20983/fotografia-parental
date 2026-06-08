import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. Importar el módulo de rutas

@Component({
  selector: 'app-tarifas',
  standalone: true,
  imports: [RouterModule], // 2. Añadirlo aquí
  templateUrl: './tarifas.html',
  styleUrl: './tarifas.css'
})
export class Tarifas {}