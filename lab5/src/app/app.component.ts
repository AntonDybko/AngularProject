import { Component } from '@angular/core';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';
import { User } from './user.modul';
import { UserInput } from './user-form/user-input.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent, UserFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  users: User[] = [];
  editedUser?: User;

  // onSendInput(userInput: UserInput): void {
  //   this.users.push({
  //     name: userInput.name,

  //   });
  // }
  //finish

  onUserRemoved(user: User) {
    this.users = this.users.filter(u => u == user);
  }

  onEditUserPressed(user: User) {
    this.editedUser = user;
  }
}
