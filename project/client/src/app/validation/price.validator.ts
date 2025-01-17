import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function priceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string;

    if (!control.value || value === '') {
      return null;
    }

    const numValue = parseFloat(value);

    if (isNaN(numValue) || numValue <= 0) {
      return { invalidPrice: 'Price must be a positive number' };
    }

    const regex = /^\d{1,8}(\.\d{1,2})?$/;
    if (!regex.test(value.toString())) {
      return { invalidPrice: 'Price must have up to 8 digits and 2 decimal places' };
    }

    return null;
  };
}