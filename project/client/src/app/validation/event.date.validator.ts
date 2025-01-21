import { AbstractControl, FormArray, FormControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function eventDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const publishingDateControl = control.get('publishingDate');
    const eventsArray = control.get('events') as FormArray | null;

    if (!publishingDateControl || !eventsArray) {
      return null;
    }

    const publishingDate = new Date(publishingDateControl.value);

    const errors: ValidationErrors = {};

    eventsArray.controls.forEach((eventGroup: any, index: number) => {
      const dateFromControl = eventGroup.get('dateFrom') as FormControl;
      const dateToControl = eventGroup.get('dateTo') as FormControl;

      const dateFrom = new Date(dateFromControl.value);
      const dateTo = new Date(dateToControl.value);

      dateFromControl.setErrors(null);
      dateToControl.setErrors(null);

      if (dateFrom <= publishingDate) {
        dateFromControl.setErrors({ dateFromBeforePublishingDate: 'DateFrom must be after publishing date' });
        errors[`dateFrom-${index}`] = 'DateFrom must be after publishing date';
      }

      if (dateTo <= dateFrom) {
        dateToControl.setErrors({ dateToBeforeDateFrom: 'DateTo must be after DateFrom' });
        errors[`dateTo-${index}`] = 'DateTo must be after DateFrom';
      }
    });

    return Object.keys(errors).length ? { eventDateErrors: errors } : null;
  };
}