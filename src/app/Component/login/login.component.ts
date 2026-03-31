import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../Service/auth-service.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { loginRequest } from '../../modele/login';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup

  constructor(private authservice: AuthServiceService, private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    this.initForm()
    this.handleGoogleCallback();
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    })
  }
  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const loginData: loginRequest = this.loginForm.value

    this.authservice.login(loginData).subscribe({
      next: (res) => {
        console.log('Vous etes connecter avec success', res)
        console.log("TOKEN =", res.token); // 🔥 IMPORTANT
        localStorage.setItem('token', res.token);
        this.router.navigate(['/home'])
      },
      error(err) {
        console.error('Erreur lors de la connection', err)
      },
    }
    )
  }

  handleGoogleCallback(): void {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const error = params.get('error');

    if (error) {
      console.error('Erreur OAuth2 :', error);
      this.router.navigate(['/login']);
      return;
    }

    if (token) {
      this.authservice.setToken(token);
      // ✅ Nettoyer le token visible dans l'URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    if (this.authservice.isAuthenticated()) {
      this.router.navigate(['/home']);
    } else {
      this.router.navigate(['/login']);
    }

  }

}
