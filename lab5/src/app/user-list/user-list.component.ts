import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../user.modul';
import { UserFormComponent } from '../user-form/user-form.component';
import { UserInput } from '../user-form/user-input.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [ UserFormComponent],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input({required: true}) users?: User[];
  @Output() userRemoved = new EventEmitter<User>();
  @Output() userEdited = new EventEmitter<UserInput>();
  editUserPressed = false;
  //@Output() editUserPressed = new EventEmitter<User>();
  @Input({required: false}) editedUser?: User;

  removeUser(user: User) {
    this.userRemoved.emit(user);
  }

  editUser(user: User) {
    this.editUserPressed = true;
    //this.editUserPressed.emit(user);
  }

  // onEditUserPressed(user: User) {
  //   console.log(user.name);
  //   this.editedUser = user;
  // }
  onUserEdit(userInput: UserInput): void {
    if(userInput.name && userInput.surname && userInput.apartment && userInput.city && userInput.house 
      && userInput.phone && userInput.street && userInput.yearOfBirth && userInput.zip) {
        this.userEdited.emit(userInput);
    }
  }
}
