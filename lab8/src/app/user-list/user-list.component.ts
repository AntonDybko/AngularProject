import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../module/user.module';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [UpperCasePipe],
  providers: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input({required: true}) users?: User[];
  @Output() userRemoved = new EventEmitter<User>();
  @Output() editUserPressed = new EventEmitter<User>();

  removePost(user: User) {
    this.userRemoved.emit(user);
  }

  editPost(user: User) {
    this.editUserPressed.emit(user);
  }
}
