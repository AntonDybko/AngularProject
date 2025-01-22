import { Component } from '@angular/core';
import { UserService } from '../service/user.service';
import { UserResponseDto } from '../service/dto/user.response.dto';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  user?: UserResponseDto;

  constructor(
    private userService: UserService,
  ){}

  ngOnInit(): void {
    this.userService.getUser().subscribe((res) => {
      this.user = res!;
    })
  }

}
