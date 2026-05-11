import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {FormsModule} from '@angular/forms'
import { json } from 'stream/consumers';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email : string = '';
  
  password : string = '';

  meassage: string ='';

  constructor(private route:Router){}

  login(){

    const saveuser= localStorage.getItem('user');
     console.log(saveuser);
    let registerUser = null;

    if(saveuser){
       
        registerUser = JSON.parse(saveuser);
    }
const users = [
    { email: 'admin@gmail.com', password: 'admin123', role: 'ADMIN' },
    { email: 'user@mail.com', password: 'user123', role: 'USER' }
  ];

  // Add registered user if exists
  if (registerUser) {
    users.push({ email: registerUser.email, password: registerUser.password, role: 'USER' });

    console.log(registerUser.email);
  }

  const foundUser = users.find(
    u => u.email === this.email && u.password === this.password
  );
  console.log(foundUser)

  if (foundUser) {
    this.meassage = 'Login success!';
    localStorage.setItem('role', foundUser.role);
    this.route.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.route.navigate(['/dashboard']);
    });
  } else {
    this.meassage = 'Invalid credentials!';
  }


  }
  


}
