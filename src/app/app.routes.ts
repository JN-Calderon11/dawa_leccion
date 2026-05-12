import { Routes } from '@angular/router';
import { NaranjoLogin } from './naranjo-login/naranjo-login';
import { NaranjoPrincipal } from './naranjo-principal/naranjo-principal';

export const routes: Routes = [
  {
    path: '',
    component: NaranjoLogin
  },
  {
    path: 'principal',
    component: NaranjoPrincipal
  }
];