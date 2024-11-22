import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user.modul';
import { ValidatorsMessageComponent } from '../validators-message/validators-message.component';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ FormsModule, ValidatorsMessageComponent ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  @Output() sendInput = new EventEmitter<User>();
  @Input({required: false}) user!: User;
  @Input({required: false}) editMode!: boolean;
  currentYear: number = new Date().getFullYear();
  minYear: number = this.currentYear - 100;
  maxYear: number = this.currentYear;

  onSumbit(form: NgForm){
    if(form.valid) {
      this.editMode = false;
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
      this.clear();
    }
  }

  clear(){
    this.user = {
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
  }
}
