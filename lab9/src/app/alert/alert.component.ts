import { Component, OnDestroy, OnInit } from '@angular/core';
import { CurrentUserService } from '../service/current.user.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss'
})
export class AlertComponent implements OnInit, OnDestroy{
  protected show: boolean = false;
  protected timeoutId: any;
  private subscription: Subscription | undefined;
  constructor(private userService: CurrentUserService){}

  ngOnInit(): void {
    this.userService.behaviorSubject$.subscribe(() => {
      this.show = true;

      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }

      this.timeoutId = setTimeout(() => {
        this.show = false;
      }, 5000)
    })
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}
