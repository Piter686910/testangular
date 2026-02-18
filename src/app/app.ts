import { Component, NgModule, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Prova } from './prova/prova';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { LoginComponent } from './login/login';

@Component({
  selector: 'app-root',
  imports: [MatSlideToggleModule,LoginComponent],
  template: `
    <app-login></app-login>
  `,
  styleUrl: './app.css',
  standalone: true,
})


export class App {
  protected readonly title = signal('test');
}



