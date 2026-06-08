import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. Importamos el módulo de rutas

@Component({
  selector: 'app-home',
  standalone: true, // Aseguramos que marque como standalone
  imports: [RouterModule], // 2. Añadimos el RouterModule aquí adentro
  templateUrl: './home.html', // 3. Verifica si tu archivo se llama así o solo 'home.html'
  styleUrl: './home.css',     // 4. Verifica si tu archivo se llama así o solo 'home.css'
})
export class HomeComponent {} // Por estándar lo llamamos HomeComponent, pero si tu clase se llama Home déjalo así