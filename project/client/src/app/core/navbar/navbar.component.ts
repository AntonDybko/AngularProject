import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnChanges {
  protected currentUser: { email: string; } | null = null;
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user =>{
      this.currentUser = user;
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.currentUser = this.authService.getCurrentUser();
  }
  

  isSignedIn(): boolean {
    return this.authService.isSignedIn();
  }

  signOut(): void {
    this.authService.signOut();
  }
}
