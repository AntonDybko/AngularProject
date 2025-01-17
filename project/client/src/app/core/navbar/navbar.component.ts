import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AuthService } from '../../service/auth.service';
import { RouterModule } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit, OnChanges {
  protected currentUser: { email: string; } | null = null;

  public constructor(
    private authService: AuthService,
    private location: Location
  ) {}

  protected goBack(): void {
    this.location.back();
  }

  public ngOnInit(): void {
    this.authService.currentUser.subscribe((user) =>{
      this.currentUser = user;
    });
  }

  public ngOnChanges(_: SimpleChanges): void {
    this.currentUser = this.authService.getCurrentUser();
  }
  

  protected isSignedIn(): boolean {
    return this.authService.isSignedIn();
  }

  protected signOut(): void {
    this.authService.signOut();
  }
}
