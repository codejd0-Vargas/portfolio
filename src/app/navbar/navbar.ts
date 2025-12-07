import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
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

}
