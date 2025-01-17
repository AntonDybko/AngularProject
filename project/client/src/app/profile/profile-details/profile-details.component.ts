import { Component, OnInit } from '@angular/core';
import { UserService } from '../../service/user.service';
import { RouterLink } from '@angular/router';
import { UserInfoResponse } from '../../service/dto/response/userinfo.response.dto';
import { ValidatorsMessageComponent } from '../../validation/validators-message/validators-message.component';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { phoneValidator } from '../../validation/phone.validator';
import { dateValidator } from '../../validation/date.validator';
import { EditProfileRequestDto } from '../../service/dto/request/edit.profile.request.dto';

@Component({
  selector: 'app-profile-details',
  standalone: true,
  imports: [RouterLink, ValidatorsMessageComponent, ReactiveFormsModule],
  templateUrl: './profile-details.component.html',
  styleUrl: './profile-details.component.scss'
})
export class ProfileDetailsComponent implements OnInit {
  protected isEditMode: boolean = false;
  protected userDetails: UserInfoResponse | null = null;
  protected editProfileForm!: FormGroup<{
    name: FormControl<string | null>;
    surname: FormControl<string | null>;
    phone: FormControl<string | null>;
    birthDate: FormControl<null | Date>;
  }>;
  protected hasChanges = {
    name: false,
    surname: false,
    birthDate: false,
    phone: false
  };

  public constructor(
    private userService: UserService,
    private fb: FormBuilder,
  ) {}

  public ngOnInit(): void {
    this.editProfileForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      surname: ["", [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      phone: ["", [phoneValidator()]],
      birthDate: [new Date(), [dateValidator()]]
    });

    this.fetchUserDetails();
    this.subscribeToFormChanges();
  }

  private fetchUserDetails(): void {
    this.userService.getUserDetails().subscribe({
      next: (data) => {
        if (data !== null) {
          this.userDetails = data;
          this.editProfileForm.patchValue({
            name: data!.name,
            surname: data!.surname,
            phone: data!.phone,
            birthDate: data!.birthDate
          });
        }
      }
    });
  }

  protected changeEditMode(): void {
    this.isEditMode = !this.isEditMode;
  }

  protected onSubmit(): void {
    if (this.editProfileForm.valid) {
      const request: EditProfileRequestDto = this.createEditUserRequest();
      this.userService.update(request).subscribe({
        next: () => {
          this.changeEditMode();
          this.fetchUserDetails();
        },
      });
    }
  }

  private createEditUserRequest(): EditProfileRequestDto {
    const editProfileRequest: EditProfileRequestDto = {
      name: this.hasChanges.name ? this.editProfileForm.value.name! : null,
      surname: this.hasChanges.surname ? this.editProfileForm.value.surname! : null,
      phone: this.hasChanges.phone ? this.editProfileForm.value.phone! : null,
      birthDate: this.hasChanges.birthDate ? this.editProfileForm.value.birthDate! : null,
    };
  
    return editProfileRequest;
  }
  

  private subscribeToFormChanges(): void {
    this.editProfileForm.get('name')?.valueChanges.subscribe((value) => {
      this.hasChanges.name = value !== this.userDetails!.name;
    });
    this.editProfileForm.get('surname')?.valueChanges.subscribe((value) => {
      this.hasChanges.surname = value !== this.userDetails!.surname;
    });
    this.editProfileForm.get('birthDate')?.valueChanges.subscribe((value) => {
      this.hasChanges.birthDate = value !== this.userDetails!.birthDate;
    });
    this.editProfileForm.get('phone')?.valueChanges.subscribe((value) => {
      this.hasChanges.phone = value !== this.userDetails!.phone;
    });
  }
}
