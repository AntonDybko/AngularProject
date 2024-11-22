import { Component, Input } from '@angular/core';
import { CustomDatePipe } from '../pipe/custom-date-pipe.pipe';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [ CustomDatePipe ],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss',
  providers: [DatePipe]
})
export class ClockComponent {
  @Input({ required: true }) public format!: '12' | '24';
  protected time: string = '';
  constructor(private datePipe: DatePipe){}

  ngOnInit(){
    setInterval(() => {
      let curentDate = new Date();
      this.time = this.datePipe.transform(curentDate, "HH:MM:SS") ?? "";
    }, 1000)
  }
}
