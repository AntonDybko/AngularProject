import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../module/user.module';
import { Address } from '../module/address.module';
import { RemoveAddressRequest } from '../module/remove-address-request.module';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [],
  providers: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input({required: true}) users?: User[];
  @Output() userRemoved = new EventEmitter<User>();
  @Output() addressRemoved = new EventEmitter<Address>();
  @Output() editUserPressed = new EventEmitter<User>();

  removeUser(user: User) {
    this.userRemoved.emit(user);
  }

  editUser(user: User) {
    this.editUserPressed.emit(user);
  }

  removeAddress(req: RemoveAddressRequest) {
    this.addressRemoved.emit(req);
  }
}
