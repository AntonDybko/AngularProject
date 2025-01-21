import { AbstractControl, FormArray, FormControl, FormGroup, ValidationErrors, ValidatorFn } from '@angular/forms';

export function eventDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const publishingDateControl = control.get('publishingDate');
    const eventsArray = control.get('events') as FormArray | null;

    if (!publishingDateControl || !eventsArray) {
      return null;
    }

    const publishingDate = new Date(publishingDateControl.value);

    const errors: ValidationErrors = {};

    eventsArray.controls.forEach((eventControl: AbstractControl, index: number) => {

      if (eventControl instanceof FormGroup) {
        const dateFromControl = eventControl.get('dateFrom') as FormControl;
        const dateToControl = eventControl.get('dateTo') as FormControl;

        const dateFrom = new Date(dateFromControl.value);
        const dateTo = new Date(dateToControl.value);

        dateFromControl.setErrors(null);
        dateToControl.setErrors(null);

        if (dateFrom <= publishingDate) {
          dateFromControl.setErrors({ dateFromBeforePublishingDate: 'Starting date must be after publishing date' });
          errors[`dateFrom-${index}`] = 'Starting date must be after publishing date';
        }

        if (dateTo <= dateFrom) {
          dateToControl.setErrors({ dateToBeforeDateFrom: 'Ending date must be after DateFrom' });
          errors[`dateTo-${index}`] = 'Ending date must be after DateFrom';
        }
      }
    });

    return Object.keys(errors).length ? { eventDateErrors: errors } : null;
  };
}