import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login-panel',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule],     // Required for FormGroup!
  templateUrl: './login-panel.html',
  styleUrl: './login-panel.scss',
})
export class LoginPanel {

 submitted = signal(false);

 formBuilder: FormBuilder = inject(FormBuilder)

  loginForm: FormGroup = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  ngOnInit(): void {

    this.loginForm.valueChanges.subscribe(() =>{
    this.submitted.set(false)
    })
    
  }

  onSubmit(){
    this.submitted.set(true);  
  }

}
