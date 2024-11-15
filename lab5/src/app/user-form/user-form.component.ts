import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserInput } from './user-input.model';
import { FormsModule } from '@angular/forms';
import { User } from '../user.modul';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  @Output() sendInput = new EventEmitter<UserInput>();
  @Input({required: false}) editedUser?: User;
  user: UserInput = {
    name: undefined,
    street: undefined,
    surname: undefined,
    city: undefined,
    zip: undefined,
    house: undefined,
    yearOfBirth: undefined,
    apartment: undefined
  };

  // name = this.editedUser?.name;
  // surname = this.editedUser?.surname;
  // phone = this.editedUser?.phone;
  // yearOfBirth = this.editedUser?.yearOfBirth;
  // street = this.editedUser?.street;
  // house = this.editedUser?.house;
  // apartment = this.editedUser?.apartment;
  // zip = this.editedUser?.zip;
  // city = this.editedUser?.city;

  constructor(){
    console.log(this.editedUser);
    if(this.editedUser) {
      this.user = this.editedUser;
      console.log(this.user);
    }
  }

  onSumbit(){
    this.sendInput.emit({
      name: this.user?.name,
      surname: this.user?.surname,
      phone: this.user?.phone,
      yearOfBirth: this.user?.yearOfBirth,
      street: this.user?.street,
      house: this.user?.house,
      apartment: this.user?.apartment,
      zip: this.user?.zip,
      city: this.user?.city
    })
    this.user = {
      name: undefined,
      street: undefined,
      surname: undefined,
      city: undefined,
      zip: undefined,
      house: undefined,
      yearOfBirth: undefined,
      apartment: undefined
    }
  }
}
