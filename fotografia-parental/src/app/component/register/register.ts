import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../app/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css' // Si usa .html y .css separados
})
export class RegisterComponent {
  // Objeto con los campos exactos que pide tu backend
  userData = {
    name: '',
    email: '',
    password: '',
    role: 'client' // Rol por defecto para los padres
  };

  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onRegister(event: Event) {
    event.preventDefault();
    this.errorMessage = '';
    this.successMessage = '';

    // Validamos que no haya campos vacíos
    if (!this.userData.name || !this.userData.email || !this.userData.password) {
      this.errorMessage = 'Por favor, rellena todos los campos obligatorios.';
      return;
    }

    // Llamada al backend a través de nuestro servicio
    this.authService.register(this.userData).subscribe({
      next: (res) => {
        this.successMessage = '¡Usuario registrado con éxito! Redirigiendo al login...';
        // Esperamos 2 segundos para que el usuario vea el mensaje verde y redirigimos
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        console.error('❌ Error en el registro:', err);
        this.errorMessage = err.error?.msg || 'Error al intentar registrar el usuario.';
      }
    });
  }
}