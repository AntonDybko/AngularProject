import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInput } from './user-input.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.scss'
})
export class UserInputComponent {
  @Output() sendInput = new EventEmitter<UserInput>();
  name = "";

  onSumbit(){
    this.sendInput.emit({
      name: this.name
    })
  }
}
