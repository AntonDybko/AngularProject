import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../module/user.module';
import { v4 as uuidv4 } from 'uuid';
import { Address } from '../module/address.module';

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
  @Input({required: true}) user!: User;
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
      name: [this.user.name, [Validators.required, Validators.minLength(3)]],
      surname: [this.user.surname, [Validators.required, Validators.minLength(3)]],
      email: [this.user.email, [Validators.required, Validators.email]],
      address: this.formBuilder.array<FormGroup<{
        street: FormControl<string | null>;
        city: FormControl<string | null>;
        zip: FormControl<string | null>;
      }>>([])
    });

    this.user.addresses.forEach(addres => {
      this.addAddress(addres);
    })
  }
  //probably need to use ngOnChance or something like that in here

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

  addAddress(address?: Address): void {
    this.verifyAddress(address);
    const addressGroup = this.formBuilder.group({
      street: [address?.street ?? '', [Validators.required]],//maybe remove ?? ''
      city: [address?.city ?? '', [Validators.required]],
      zip: [address?.zip ?? '', [Validators.required, Validators.pattern('^[0-9]{2}-[0-9]{3}$')]],
    });
    this.address.push(addressGroup);
  }

  verifyAddress(address?: Address) {
    if(address){
      let existingUser = this.user.addresses.find(a => a.id == address.id);
      if(existingUser){
        return false
      }
      return true;
    }
    return true;
  }

  removeAddress(index: number): void {
    this.address.removeAt(index);
  }


  onSumbit(){
    if(this.userForm.valid) {
      const formValue = this.userForm.value;
      const addresses = formValue.address!.map((address: any) => ({
        id: uuidv4(),
        street: address.street,
        city: address.city,
        zip: address.zip
      }));

      this.sendInput.emit({
        id: this.user.id ?? uuidv4(),
        name: formValue.name ?? '',
        surname: formValue.surname ?? '',
        email: formValue.email ?? '',
        addresses: addresses
      })
      this.clearForm();
    }
  }

  clearForm(){
    this.userForm.reset();
    this.editMode = false;
    this.editModeChanged.emit(this.editMode);
  }
}
