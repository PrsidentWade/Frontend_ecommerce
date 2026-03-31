import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../Service/auth-service.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { registerRequest } from '../../modele/register';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup

  constructor(private authservice: AuthServiceService, private fb: FormBuilder, private router: Router) { }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.iniForm()
  }
  get f() {
    return this.registerForm.controls;
  }

  iniForm(): void {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    })
  }

  onSubmit(): void {
    if (this.registerForm.invalid) return;

    const registerData: registerRequest = this.registerForm.value
    this.authservice.register(registerData).subscribe({
      next: (data) => {
        console.log("Compte creer avec Success !!!", data)
        this.router.navigate(['/login'])
      },
      error(err) {
        console.error("Erreur lors de la creation de compte ", err)
      },
    })
  }


}
