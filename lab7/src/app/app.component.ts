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
  protected lastClockTime: string = '';
  @ViewChild("clock") clock!: ClockComponent;

  onChangeFormat(){
    this.format = this.format == "12" ? "24" : "12";
  }

  onChanceClockStatus(){
    if (this.showClock) {
      this.lastClockTime = this.clock.time;
    }
    this.showClock = !this.showClock;
  }
}
