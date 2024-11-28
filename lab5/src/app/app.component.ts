import { Component} from '@angular/core';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';
import { User } from './user.modul';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent, UserFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  users: User[] = [];
  editMode: boolean = false;
  selectedUser: User = {
    name: '',
    street: '',
    surname: '',
    city: '',
    zip: '',
    house: 0,
    yearOfBirth: 0,
    apartment: 0,
    phone: 0
  };

  ngOnInit(){
    console.log("init")
  }

  onUserEdit(user: User){
    this.editMode = !this.editMode;
    this.selectedUser = {...user};
  }

  onUserRemoved(user: User) {
    this.users = this.users.filter(u => u.name != user.name);
  }


  onSendInput(user: User): void {
    const index = this.users.findIndex(u => u.name == user.name);
    console.log(index);
    if(index == -1) {
      this.users.push(user);
    } else {
      this.users[index] = user;
    }
  }
}
