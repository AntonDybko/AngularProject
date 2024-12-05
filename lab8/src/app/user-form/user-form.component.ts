import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../module/user.module';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ ReactiveFormsModule ],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent {
  @Output() sendInput = new EventEmitter<User>();
  @Output() editModeChanged = new EventEmitter<boolean>();
  //@Input({required: true}) user!: User;
  userForm!: FormGroup<{
    name: FormControl<string | null>;
    surname: FormControl<string | null>;
    email: FormControl<string | null>;
    address: FormArray<FormGroup<{
      street: FormControl<string | null>;
      city: FormControl<string | null>;
      zip: FormControl<string | null>;
    }>>;
  }>
  @Input({required: true}) editMode!: boolean;

  public constructor(private formBuilder: FormBuilder){}

  ngOnInit(): void {
    this.userForm = this.formBuilder.group({
      name: ['', [Validators.required]],
      surname: ['', [Validators.required]],
      email: ['', [Validators.required]],
      address: this.formBuilder.array<FormGroup<{
        street: FormControl<string | null>;
        city: FormControl<string | null>;
        zip: FormControl<string | null>;
      }>>([])
    });

    console.log(this.userForm);
  }

  get address(): FormArray<FormGroup<{
    street: FormControl<string | null>;
    city: FormControl<string | null>;
    zip: FormControl<string | null>;
  }>> {
    return this.userForm.controls.address as FormArray<FormGroup<{
      street: FormControl<string | null>;
      city: FormControl<string | null>;
      zip: FormControl<string | null>;
    }>>;
  }

  addAddress(): void {
    const addressGroup = this.formBuilder.group({
      street: ['', [Validators.required]],
      city: ['', [Validators.required]],
      zip: ['', [Validators.required]],
    });
    this.address.push(addressGroup);
  }

  removeAddress(index: number): void {
    this.address.removeAt(index);
  }


  onSumbit(){
    if(this.userForm.valid) {
      const formValue = this.userForm.value;
      //this.editMode = false;
      const addresses = formValue.address!.map((address: any) => ({
        street: address.street,
        city: address.city,
        zip: address.zip
      }));

      this.sendInput.emit({
        id: uuidv4(),
        name: formValue.name ?? '',
        surname: formValue.surname ?? '',
        email: formValue.email ?? '',
        addresses: addresses
      })
      this.userForm.reset();
    }
  }

  clearForm(){
    this.userForm.reset();
    this.editMode = false;
    this.editModeChanged.emit(this.editMode);
  }
}
