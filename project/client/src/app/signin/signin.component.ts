import { Component, OnInit } from '@angular/core';
import { AuthService } from '../service/auth.service';
import { SignInRequestDto } from '../service/dto/request/signin.request.dto';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { passwordValidator } from '../validation/password/password.validator';
import { emailValidator } from '../validation/email.validator';
import { StandardErrorResponse } from '../service/dto/response/error.response.dto';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.scss'
})
export class SignInComponent implements OnInit {
  protected signInForm!: FormGroup<{
    email: FormControl<string | null>;
    password: FormControl<string | null>;
  }>
  constructor(
    private formBuilder: FormBuilder, 
    private authService: AuthService, 
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.signInForm = this.formBuilder.group({
      email: ["", [emailValidator()]],
      password: ["", [passwordValidator()]],
    })
  }

  protected signIn(): void {
    const request: SignInRequestDto = { email: this.signInForm.value.email!, password: this.signInForm.value.password! };

    this.authService.signIn(request).subscribe({
      next: () => {
        this.router.navigate(["/"]);
      },
    });
  }
}
