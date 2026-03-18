import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { Auth } from '../../services/auth'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterModule],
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
      this.auth.setLoginState(true);
      this.router.navigate(['/products'])
    })
  }

}