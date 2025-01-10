import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const phonePattern = /^[0-9]{11}$/;

    if (!control.value) {
        return { required: true };
    }

    if (!control.value || !phonePattern.test(control.value)) {
      return { invalidPhone: true };
    }

    return null;
  };
}