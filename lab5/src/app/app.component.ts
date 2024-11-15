import { Component, EventEmitter, Output } from '@angular/core';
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
  // editedUser?: User;

  onSendInput(userInput: UserInput): void {
    if(userInput.name && userInput.surname && userInput.apartment && userInput.city && userInput.house 
      && userInput.phone && userInput.street && userInput.yearOfBirth && userInput.zip) {
      this.users.push({
        name: userInput.name,
        surname: userInput.surname,
        apartment: userInput.apartment,
        city: userInput.city,
        house: userInput.house,
        phone: userInput.phone,
        street: userInput.street,
        yearOfBirth: userInput.yearOfBirth,
        zip: userInput.zip
      });
    }
  }

  onUserEdited(userInput: UserInput): void {
    if(userInput.name && userInput.surname && userInput.apartment && userInput.city && userInput.house 
      && userInput.phone && userInput.street && userInput.yearOfBirth && userInput.zip) {
        this.users = this.users.map(x => {
          if(x.name == userInput.name) {
            if(userInput.name && userInput.surname && userInput.apartment && userInput.city && userInput.house 
              && userInput.phone && userInput.street && userInput.yearOfBirth && userInput.zip) {
              return {
                name: userInput.name,
                surname: userInput.surname,
                apartment: userInput.apartment,
                city: userInput.city,
                house: userInput.house,
                phone: userInput.phone,
                street: userInput.street,
                yearOfBirth: userInput.yearOfBirth,
                zip: userInput.zip
              }
            }
          }
          return x;
        })
      }
  }

  onUserRemoved(user: User) {
    this.users = this.users.filter(u => u == user);
  }

  // onEditUserPressed(user: User) {
  //   console.log(user.name);
  //   this.editedUser = user;
  // }
}
