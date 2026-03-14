import { Component } from '@angular/core';
import { Router } from '@angular/router'

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(private router: Router) {}

  logout() {
    if(localStorage.getItem("token")){
    localStorage.removeItem("token")
    }
    this.router.navigate(['/login'])
  }
}