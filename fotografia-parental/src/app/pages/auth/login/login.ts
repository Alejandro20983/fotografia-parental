import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; // 🔄 Actualizado: Importamos RouterLink aquí
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';     
import { AuthService } from '../../../services/auth'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // 🔄 Actualizado: Añadido RouterLink al array de imports
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  // Objeto para guardar lo que el usuario escribe en la pantalla
  credentials = {
    email: '',
    password: ''
  };

  // Para mostrar un mensaje en la pantalla si el login falla
  errorMessage: string = '';

  // Inyectamos tanto el Router como tu nuevo AuthService
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  onLogin(event: Event) {
    event.preventDefault();
    this.errorMessage = '';

    // 1. Validamos rápido que no envíe campos vacíos
    if (!this.credentials.email || !this.credentials.password) {
      this.errorMessage = 'Por favor, introduce tu email y contraseña.';
      return;
    }

    // 2. Conexión real con tu Backend
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        console.log('🔑 ¡Login correcto en el Backend! Token guardado.');
        
        // Redirección real: Como ya funciona, nos lo llevamos a la galería con éxito
        this.router.navigate(['/mi-galeria']);
      },
      error: (err) => {
        console.error('❌ Error al iniciar sesión:', err);
        // Si el backend nos dice que la contraseña o el correo fallaron, lo pintamos
        this.errorMessage = err.error?.msg || 'Error de conexión con el servidor.';
      }
    });
  }
}