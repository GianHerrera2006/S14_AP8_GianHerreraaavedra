import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { AdopcionesComponent } from './pages/adopciones/adopciones.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { ContactoComponent } from './pages/contacto/contacto.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },

  { path: 'inicio', component: InicioComponent },
  { path: 'adopciones', component: AdopcionesComponent },
  { path: 'servicios', component: ServiciosComponent },
  { path: 'contacto', component: ContactoComponent },

  { path: '**', redirectTo: '' }
];