import { Component, OnInit } from '@angular/core';
import { CurrentUserService } from '../service/current.user.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CurrentUser } from '../module/current.user.module';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss'
})
export class UserFormComponent implements OnInit{
  user!: CurrentUser;
  userForm!: FormGroup<{
    name: FormControl<string | null>;
    surname: FormControl<string | null>;
    mail: FormControl<string | null>;
  }>
  constructor(private formBuilder: FormBuilder, private userService: CurrentUserService){}

  ngOnInit(): void {
    this.user = this.userService.getUser();
    this.userForm = this.formBuilder.group({
      name: [this.user.name, [Validators.required]],
      surname: [this.user.surname, [Validators.required]],
      mail: [this.user.mail, [Validators.required]]
    })
  }

  onSubmit(){
    if(this.userForm.valid){
      const value = this.userForm.value;
      this.userService.updateUser({
        name: value.name ?? '',
        surname: value.surname ?? '',
        mail: value.mail ?? ''
      })
    }
  }
}
