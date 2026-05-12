import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-naranjo-principal',
  standalone: true,
  imports: [
    FormsModule,
    MatToolbarModule,
    MatSnackBarModule
  ],
  templateUrl: './naranjo-principal.html',
  styleUrl: './naranjo-principal.css'
})
export class NaranjoPrincipal {

  cedula = '';
  nombre = '';
  apellido = '';
  password = '';

  registros: any[] = [];

  constructor(
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  guardar() {
    const persona = {
      cedula: this.cedula,
      nombre: this.nombre,
      apellido: this.apellido,
      password: this.password
    };

    this.registros.push(persona);
    console.log(this.registros);

    this.snackBar.open(
      'Total de objetos: ' + this.registros.length,
      'Cerrar',
      { duration: 3000 }
    );

    this.cedula = '';
    this.nombre = '';
    this.apellido = '';
    this.password = '';
  }

  salir() {
    this.router.navigate(['/']);
  }
}