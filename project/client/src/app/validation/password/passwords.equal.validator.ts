import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordsEqualValidator(first: string, second: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const newPassword = control.get(first)?.value as string;
    const repeatNewPassword = control.get(second)?.value as string;
    
    return newPassword === repeatNewPassword ? null : { passwordMismatch: true };
  };
}