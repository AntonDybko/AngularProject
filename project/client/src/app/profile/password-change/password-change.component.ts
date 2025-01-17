import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { passwordValidator } from '../../validation/password/password.validator';
import { passwordsNotEqualValidator } from '../../validation/password/passwords.not.equal.validator';
import { passwordsEqualValidator } from '../../validation/password/passwords.equal.validator';
import { UserService } from '../../service/user.service';
import { ChangePasswordRequestDto } from '../../service/dto/request/change.password.request.dto';
import { ValidatorsMessageComponent } from '../../validation/validators-message/validators-message.component';

@Component({
  selector: 'app-password-change',
  standalone: true,
  imports: [ValidatorsMessageComponent, ReactiveFormsModule],
  templateUrl: './password-change.component.html',
  styleUrl: './password-change.component.scss'
})
export class PasswordChangeComponent implements OnInit {
  protected changePasswordForm!: FormGroup<{
      currentPassword: FormControl<string | null>;
      newPassword: FormControl<string | null>;
      repeatNewPassword: FormControl<string | null>;
    }>;

  public constructor(
    private fb: FormBuilder, 
    private userService: UserService, 
    private router: Router,
  ) {}

  public ngOnInit(): void {
    this.changePasswordForm = this.fb.group(
      {
        currentPassword: ['', [passwordValidator()]],
        newPassword: ['', [passwordValidator()]],
        repeatNewPassword: ['', []]
      },
      { validators: [
        passwordsEqualValidator('newPassword', 'repeatNewPassword'),
        passwordsNotEqualValidator('currentPassword', 'newPassword')
      ]}
    );

    this.changePasswordForm.get('newPassword')?.valueChanges.subscribe(() => {
      this.changePasswordForm.get('repeatNewPassword')?.updateValueAndValidity();
    });

    this.changePasswordForm.get('currentPassword')?.valueChanges.subscribe(() => {
      this.changePasswordForm.get('newPassword')?.updateValueAndValidity();
    });
  }

  protected onSubmit(): void {
    if (this.changePasswordForm.valid) {
      const request: ChangePasswordRequestDto = {
        currentPassword: this.changePasswordForm.value.currentPassword!,
        newPassword: this.changePasswordForm.value.newPassword!
      };
      this.userService.changePassword(request).subscribe({
        next: (success: boolean) => {
          if(success) {
            this.router.navigate(["/profile"]);
          }
        },
        error: (error) => {
          // Optional: handle the error scenario if you want to display a message
          console.error('Password change failed:', error);
        }
      });
    }
  }

  protected cancel(): void {
    this.router.navigate(["/profile"]);
  }
}
