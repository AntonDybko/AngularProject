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
  @Input({required: true}) editedUser?: User;
  
  name = this.editedUser?.name;
  surname = this.editedUser?.surname;
  phone = this.editedUser?.phone;
  yearOfBirth = this.editedUser?.yearOfBirth;
  street = this.editedUser?.street;
  house = this.editedUser?.house;
  apartment = this.editedUser?.apartment;
  zip = this.editedUser?.zip;
  city = this.editedUser?.city;

  onSumbit(){
    this.sendInput.emit({
      name: this.name,
      surname: this.surname,
      phone: this.phone,
      yearOfBirth: this.yearOfBirth,
      street: this.street,
      house: this.house,
      apartment: this.apartment,
      zip: this.zip,
      city: this.city
    })
  }
}
