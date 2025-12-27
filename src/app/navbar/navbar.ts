import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgClass],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  menuOption : string = '';
  onOption(menuOption : string){
    this.menuOption = menuOption;
  }
  @Input() darkMode!: boolean;
  @Output() toggleDarkMode  = new EventEmitter<void>();

  onToggleDarkMode(){
    this.toggleDarkMode.emit();
  }

}
