import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const passwordPattern = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/

    if (!control.value) {
        return { required: true };
    }

    if (control.value.length < 10) {
      return { minlength: true };
    }
  
    if (control.value.length > 50) {
      return { maxlength: true };
    }

    if (!passwordPattern.test(control.value)) {
      return { invalidPassword: true };
    }

    return null;
  };
}