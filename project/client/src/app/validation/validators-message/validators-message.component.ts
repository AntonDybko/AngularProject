import { Component, Input } from '@angular/core';
import { AbstractControl, FormControl } from '@angular/forms';

@Component({
  selector: 'app-validators-message',
  standalone: true,
  imports: [],
  templateUrl: './validators-message.component.html',
  styleUrl: './validators-message.component.scss'
})
export class ValidatorsMessageComponent {
  @Input({ required: true}) control!: AbstractControl;
}
