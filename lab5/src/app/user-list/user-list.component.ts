import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../user.modul';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input({required: true}) users?: User[];
  @Output() userRemoved = new EventEmitter<User>();
  @Output() editUserPressed = new EventEmitter<User>();

  removeUser(user: User) {
    this.userRemoved.emit(user);
  }

  editUser(user: User) {
    this.editUserPressed.emit(user);
  }
}
