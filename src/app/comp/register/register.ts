import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [CommonModule,FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {


  user = {
    name:'',
    email:'',
    password:''

  };

  message:string='';

  constructor(private router:Router){}

  register(){
    
    if(this.user.name && this.user.email && this.user.password){

      localStorage.setItem('user',JSON.stringify(this.user));
      this.message = 'Registered successfully!';
      this.router.navigate(['/login']);
    }else{
        this.message = 'Please fill all fields!';

    }

  }

}
