import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // La URL de tu backend de Node/Express
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient) { }

  // 🚪 Función para Registrar un usuario nuevo
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  // 🔑 Función para Iniciar Sesión (Login)
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(res => {
        // Si el backend nos devuelve el token, lo guardamos en el navegador
        if (res && res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
        }
      })
    );
  }

  // 🔒 Comprobar si el usuario está logueado (si existe el token)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // 🚪 Cerrar Sesión (Borrar el rastro)
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}