import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private darkMode = signal<boolean>(false);
  protected readonly darkMode$ = computed(() => this.darkMode());
  protected readonly title = signal('portfolio');

 

  setDarkMode() {
  const newValue = !this.darkMode();
  this.darkMode.set(newValue);

  // activa/desactiva el modo oscuro
  document.documentElement.classList.toggle('dark', newValue);
}
}
