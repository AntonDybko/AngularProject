import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordsNotEqualValidator(first: string, second: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const currentPassword = control.get(first)?.value as string;
    const newPassword = control.get(second)?.value as string;
    
    return currentPassword !== newPassword ? null : { passwordRepeat: true };
  };
}