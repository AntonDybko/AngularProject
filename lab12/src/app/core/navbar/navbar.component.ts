import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  protected status;
  constructor(
    private authService: AuthService
  ) {
    this.status = this.authService.isLoggedIn();
  }

  protected changeStatus(){
    this.status = !this.status;

    if (this.authService.isLoggedIn()) {
      this.authService.logout();
    } else {
      this.authService.login().subscribe();
    }
  }
}
