import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, of } from "rxjs";
import { StandardizedResponse } from "./dto/response/standard.response";
import { ToastrService } from "ngx-toastr";
import { UserInfoResponse } from "./dto/response/userinfo.response.dto";
import { EditProfileRequestDto } from "./dto/request/edit.profile.request.dto";
import { ChangePasswordRequestDto } from "./dto/request/change.password.request.dto";
import { environment } from "../../environmens/environment";


@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/api/user`;

  public constructor(
        private httpClient: HttpClient,
        private toastr: ToastrService
  ) {}

  public getUserDetails(): Observable<UserInfoResponse | null> {
    return this.httpClient.get<StandardizedResponse<UserInfoResponse>>(`${this.apiUrl}/profile/info`)
      .pipe(
        map((response) => {
          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
          
          return of(null);
        })
      );
  }

  public update(request: EditProfileRequestDto): Observable<UserInfoResponse | null> {
    return this.httpClient.put<StandardizedResponse<UserInfoResponse>>(`${this.apiUrl}/profile/info`, request)
      .pipe(
        map((response) => {
          this.toastr.success(response.message, `Status ${response.status}`, { timeOut: 2000} );
          
          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
          
          return of(null);
        })
      );
  }

  public changePassword(request: ChangePasswordRequestDto): Observable<boolean> {
    return this.httpClient.put<StandardizedResponse<string>>(`${this.apiUrl}/profile/password`, request)
      .pipe(
        map((response) => {
          this.toastr.success(response.message, `Status ${response.status}`, { timeOut: 3000} );
          
          return true;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
          
          return of(false);
        })
      );
  }
}