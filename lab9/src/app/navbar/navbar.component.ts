import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CurrentUserService } from '../service/current.user.service';
import { CurrentUser } from '../module/current.user.module';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit{
  user!: CurrentUser;
  constructor(private userService: CurrentUserService){}

  ngOnInit(): void {
    this.userService.behaviorSubject$.subscribe(user =>{
      this.user = user;
    });
  }
}
