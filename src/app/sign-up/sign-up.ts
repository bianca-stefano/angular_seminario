import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ValidationError } from '@angular/forms/signals';


@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {

  formSignUp = new FormGroup({
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confPassword:new FormControl('', [Validators.required]),
  },
[this.isMisMatch]);

isMisMatch (control: AbstractControl): ValidationErrors | null {
  if(control.get('password')?.value !== control.get('confPassword')?.value){
    return {passwordMismatch: true};
  }
  return null;
}


  onSubmit(){
    console.log(this.formSignUp.value);
  }
}
