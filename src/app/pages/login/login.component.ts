import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm!: FormGroup;
  error = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  login() {

    const email = this.loginForm.value.email;
    const password = this.loginForm.value.password;

    if (
      email === 'admin@miapp.com' &&
      password === '123456'
    ) {
      localStorage.setItem('login', 'true');
      this.router.navigate(['/inicio']);
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }

}