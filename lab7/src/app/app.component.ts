import { Component, ComponentRef, ElementRef, Input, OnChanges, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { ClockComponent } from './clock/clock.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ ClockComponent ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  protected format: "12" | "24" = "24";
  protected showClock: boolean = true;
  @ViewChild("clock") clock!: ComponentRef<ClockComponent>;

  ngOnInit(){
    this.clock.onDestroy(() => {
      console.log("great")
    });
  }

  //afterviewshildren

  // onCreateClock(){
  //   this.onChanceClockStatus();
  //   this.clock.nativeElement.
  // }

  // onDestroyClock(){
  //   this.onChanceClockStatus();
  // }

  onChangeFormat(){
    this.format = this.format == "12" ? "24" : "12";
  }

  onChanceClockStatus(){
    this.showClock = !this.showClock;
  }
}
