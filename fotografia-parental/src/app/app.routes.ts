import { Routes } from '@angular/router';
import { HomeComponent } from './pages/public/home/home';
import { Tarifas} from './pages/public/tarifas/tarifas';
import { ReservaComponent } from './pages/public/reservas/reservas'; // Corregido a singular y con .component
import { LoginComponent } from './pages/auth/login/login';
import { RegisterComponent } from './component/register/register'; // Asegúrate de que la ruta sea correcta
import { GaleriaClienteComponent } from './pages/dashboard/galeria-cliente/galeria-cliente';

export const routes: Routes = [
  // Rutas Públicas
  { path: '', component: HomeComponent },
  { path: 'tarifas', component: Tarifas },
  { path: 'reservar', component: ReservaComponent },
  
  // Rutas Privadas / Autenticación
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'mi-galeria', component: GaleriaClienteComponent },

  // Redirección por si escriben cualquier otra ruta en el navegador
  { path: '**', redirectTo: '', pathMatch: 'full' }
];