import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { AuthStore } from '../../services/auth.store';
@Component({
  selector: 'app-login',
  imports: [MatFormFieldModule,MatInputModule,MatButtonModule,MatCardModule,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  private authService = inject(Auth);
  private router = inject(Router);
  private authStore=inject(AuthStore);
  login() {
    if (this.loginForm.invalid) return;
    const payload=this.loginForm.getRawValue();
    this.authService.login(payload).subscribe({
      next: (res) =>{
        this.authStore.setSession(res);
        console.log("Login success");
        this.router.navigate(['/patients'])
      }, 
      error: () => alert('Invalid username or password')
    })
  }
}
