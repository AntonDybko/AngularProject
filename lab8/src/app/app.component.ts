import { Component} from '@angular/core';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';
import { User } from './module/user.module';
import { UserService } from './services/user.service';
import { Address } from './module/address.module';
import { RemoveAddressRequest } from './module/remove-address-request.module';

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
    id: '',
    name: '',
    surname: '',
    email: '',
    addresses: []
  };
  currentPage: number = 1;
  totalPages: number = 0;

  constructor(private userService: UserService) {
    this.loadPosts();
  }

  loadPosts() {
    this.users = this.userService.getUsersPage(this.currentPage);
    this.totalPages = this.userService.getTotalPages();
  }

  onUserEdit(user: User){
    this.editMode = true;
    this.selectedUser = {...user};
  }

  onUserRemoved(user: User) {
    this.userService.removeUser(user);
    this.loadPosts();
  }

  onAddressRemoved(req: RemoveAddressRequest) {
    this.userService.removeUserAddress(req);
    this.loadPosts();
  }

  onSendInput(user: User): void {
    console.log("plus user")
    this.userService.addOrUpdateUser(user);
    this.loadPosts();
  }

  goToPreviousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadPosts();
    }
  }

  goToNextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadPosts();
    }
  }
}
