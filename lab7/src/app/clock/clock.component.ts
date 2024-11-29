import { AfterViewInit, Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [ ],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss',
  providers: [DatePipe]
})
export class ClockComponent implements OnInit {
  @Input({ required: true }) public format!: '12' | '24';
  protected time: string = '';
  protected run: boolean = true;
  constructor(private datePipe: DatePipe){}
  

  ngOnInit() {
    // console.log("create")
    this.createTime();
    setInterval(() => {
      if(this.run){
        this.createTime();
      }
    }, 1000)
  }

  // ngOnDestroy(){
  //   console.log("destroy")
  // }

  createTime(){
    let curentDate = new Date();
    if(this.format == '12') {
      this.time = this.datePipe.transform(curentDate, "hh:mm:ss") ?? "";
    } else {
      this.time = this.datePipe.transform(curentDate, "HH:mm:ss") ?? "";
    }
  }

  onStart() {
    this.run=true;
  }

  onStop() {
    this.run = false;
  }
}
