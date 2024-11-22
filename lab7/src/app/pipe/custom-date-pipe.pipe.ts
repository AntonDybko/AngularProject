import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'customDatePipe',
  standalone: true,
})
export class CustomDatePipe implements PipeTransform {
  transform(value: Date, format: "12" | "24"): string {
    let modifiedDate = value;
    if(format == "12"){
      modifiedDate.setHours(value.getHours() % 12)
      console.log(modifiedDate.getHours() + ":" + modifiedDate.getMinutes() + ":" + modifiedDate.getSeconds())
      //modifiedDate = modifiedDate.getDate()
      return modifiedDate.toString();
    } else {
      return value.toString()
    }
  }
}
