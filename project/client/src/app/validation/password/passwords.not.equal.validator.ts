import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordsNotEqualValidator(first: string, second: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const currentPassword = control.get(first)?.value;
        const newPassword = control.get(second)?.value;
    
        return currentPassword !== newPassword ? null : { passwordRepeat: true };
    };
}