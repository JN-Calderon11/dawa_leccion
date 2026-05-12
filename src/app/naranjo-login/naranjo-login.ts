import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-naranjo-login',
  standalone: true,
  imports: [FormsModule, MatToolbarModule],
  templateUrl: './naranjo-login.html',
  styleUrl: './naranjo-login.css'
})
export class NaranjoLogin {

  usuario = '';
  clave = '';
  mensaje = '';

  constructor(private router: Router) {}

  login() {

    if (
      this.usuario === { usuario: 'admin', clave: '1234' }.usuario &&
      this.clave === { usuario: 'admin', clave: '1234' }.clave
    ) {
      this.mensaje = 'Acceso correcto';
      this.router.navigate(['/principal']);
    } else {
      this.mensaje = 'Usuario o clave incorrectos';
    }

  }

}