import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    if (!control.value) {
      return { required: true };
    }

    const today = new Date().setHours(0, 0, 0, 0);
    const date = new Date(control.value).setHours(0, 0, 0, 0);

    if (date >= today) {
      return { invalidDate: true };
    }

    return null;
  };
}