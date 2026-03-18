import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { Auth} from '../../services/auth'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  user:any={}

  constructor(
    private auth:Auth,
    private router:Router
  ){}

  register(){

    this.auth.register(this.user)
    .subscribe(()=>{

      alert("User Registered")

      this.router.navigate(['/login'])

    })

  }

}