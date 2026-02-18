// import { Component } from '@angular/core';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';

// @Component({
//   selector: 'app-login',
//   imports: [
//     MatFormFieldModule, // Necessario per <mat-form-field> e <mat-label>
//     MatInputModule,     // Necessario per <input matInput>
//     MatButtonModule     // Utile per il bottone del login
//   ],
//   templateUrl: './login.html',
//   styleUrl: './login.css',
//   standalone: true
// })
// export class LoginComponent {

// }

import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators, FormGroup } from '@angular/forms';

// Import moduli Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
  ],
  templateUrl: './login.html', // Assicurati che il nome file sia giusto
  styleUrl: './login.css',
})
export class LoginComponent implements OnInit, AfterContentInit, AfterContentChecked,
 AfterViewChecked,AfterViewInit,DoCheck, OnDestroy {
  constructor() { console.log('LoginComponent creato'); }

  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }

  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
  }

  ngDoCheck(): void {
    console.log('ngDoCheck');
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }
ngOnInit(): void {
  console.log('ngOnInit()');
}
  // Variabile per gestire la visibilità della password
  hide = true;

  // Definizione del Form con validatori
  loginForm = new FormGroup({
    // matricola: new FormControl('', [Validators.required, Validators.matricola]),
    matricola: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  // Funzione chiamata quando si preme "Accedi"
  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Dati Login:', this.loginForm.value);
      alert('Login effettuato con successo! (Guarda la console)');
    }
  }

  // Funzione chiamata quando si preme "Password dimenticata"
  onReset() {
    console.log('Navigazione verso Reset Password...');
    alert('Funzionalità di reset password non ancora implementata');
  }

  // Funzione per ottenere i messaggi di errore matricola
  // getErrorMessage() {
  //   const matricola = this.loginForm.get('matricola');
  //   if (matricola?.hasError('required')) {
  //     return 'Inserisci la tua matricola';
  //   }
  //   return matricola?.hasError('matricola') ? 'Matricola non valida' : '';
  // }
}
