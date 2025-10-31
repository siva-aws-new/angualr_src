import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  constructor(private router: Router) { }
  username = '';
  password = '';
  errorMessage = '';
  showPassword: boolean = false;
 login() {
  if ((this.username === 'student' || this.username === 'Student') && this.password === 'Ecehod@123') {

    // Store login status locally (for reference)
    localStorage.setItem('loggedIn', 'true');

    // Redirect to Wix site with an authentication token
    window.location.href = 'https://sivamaniaero.wixsite.com/my-site-7?auth=ok';

  } else {
    this.errorMessage = 'Invalid username or password!';
  }
}



  ngOnInit() {

  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
