import { Component, OnInit } from '@angular/core';
import { SignUpRequestDto } from '../service/dto/request/signup.request.dto';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../service/auth.service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { passwordValidator } from '../validation/password/password.validator';
import { phoneValidator } from '../validation/phone.validator';
import { emailValidator } from '../validation/email.validator';
import { ValidatorsMessageComponent } from '../validation/validators-message/validators-message.component';
import { dateValidator } from '../validation/date.validator';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, ValidatorsMessageComponent, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit{
  protected signupForm!: FormGroup<{
    email: FormControl<string | null>;
    name: FormControl<string | null>;
    surname: FormControl<string | null>;
    birthDate: FormControl<string | null>;
    phone: FormControl<string | null>;
    password: FormControl<string | null>;
  }>

  constructor(
    private fb: FormBuilder, 
    private authService: AuthService, 
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      email: ['', [emailValidator()]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      surname: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      birthDate: ['', [dateValidator()]],
      phone: ['', [phoneValidator()]],
      password: ['', [passwordValidator()]]
    });
  }

  protected onSubmit(): void {
    if (this.signupForm.valid) {
      const request: SignUpRequestDto = {
        email: this.signupForm.value.email!,
        name: this.signupForm.value.name!,
        surname: this.signupForm.value.surname!,
        birthDate: this.signupForm.value.birthDate!,
        phone: this.signupForm.value.phone!,
        password: this.signupForm.value.password!
      }
      this.authService.signup(request).subscribe({
        next: () => {
          this.router.navigate(["/signin"]);
        },
      });
    }
  }
}
