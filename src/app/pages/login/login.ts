import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Router } from '@angular/router'
import { Auth } from '../../services/auth'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  user:any = {}

  constructor(
    private auth:Auth,
    private router:Router
  ){}

  login(){

    this.auth.login(this.user)
    .subscribe((res:any)=>{

      localStorage.setItem("token", res.token)

      this.router.navigate(['/products'])

    })

  }

}