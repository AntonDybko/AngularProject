import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, of } from "rxjs";
import { JwtAuthenticationResponse } from "./dto/response/jwt.response.dto";
import { SignInRequestDto } from "./dto/request/signin.request.dto";
import { StandardizedResponse } from "./dto/response/standard.response";
import { SignUpRequestDto } from "./dto/request/signup.request.dto";
import { CurrentUser } from "../module/current.user.module";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { environment } from "../../environmens/environment";


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public currentUser = new BehaviorSubject<CurrentUser | null>({
    email: "",
  });
  private currentUserKey = 'current-user';
  private accessTokenKey = 'access-token';
  private refreshTokenKey = 'refresh-token';
  private apiUrl = `${environment.apiUrl}/auth`;

  public constructor(
        private httpClient: HttpClient,
        private router: Router,
        private toastr: ToastrService
  ) {
    const user = localStorage.getItem(this.currentUserKey);
    this.currentUser = new BehaviorSubject<CurrentUser | null>(user ? JSON.parse(user) : null);
  }

  public getAccessToken(): string | null {
    const token = localStorage.getItem(this.accessTokenKey);
    
    return token;
  }

  public getRefreshToken(): string | null{
    const token = localStorage.getItem(this.refreshTokenKey);
    
    return token ?? null;
  }

  public updateCurrentUser(user: CurrentUser | null): void {
    localStorage.setItem(this.currentUserKey, JSON.stringify(user));
    this.currentUser.next(user);
  }

  public signIn(request: SignInRequestDto): Observable<JwtAuthenticationResponse | null> {
    return this.httpClient.post<StandardizedResponse<JwtAuthenticationResponse>>(
      `${this.apiUrl}/signin`,
      request
    ).pipe(
      map((response) => {
        this.updateCurrentUser({email: request.email});
        localStorage.setItem(this.accessTokenKey, response.data!.accessToken);
        localStorage.setItem(this.refreshTokenKey, response.data!.refreshToken);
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

  public signup(request: SignUpRequestDto): Observable<string | null> {
    return this.httpClient.post<StandardizedResponse<string>>(`${this.apiUrl}/signup`, request)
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

  public isSignedIn(): boolean {
    const token = localStorage.getItem(this.accessTokenKey);
    
    return !!token;
  }

  public refreshAccessToken(): Observable<JwtAuthenticationResponse | null> {
    const refreshToken = localStorage.getItem(this.refreshTokenKey);

    if (!refreshToken) {
      this.clearStorage();
      
      return of(null);
    }
    
    return this.httpClient.post<StandardizedResponse<JwtAuthenticationResponse>>(
      `${this.apiUrl}/refresh`,
      { refreshToken: refreshToken }
    ).pipe(
      map((response) => {
        localStorage.setItem(this.accessTokenKey, response.data!.accessToken);
        localStorage.setItem(this.refreshTokenKey, response.data!.refreshToken);
        
        return response.data;
      }),
      catchError((error) => {
        if(error.error) {
          this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          this.clearStorage();
        }
        
        return of(null);
      })
    );
  }

  public getCurrentUser(): { email: string } | null {
    return this.currentUser.value;
  }

  public signOut(): void {
    this.logout().subscribe({
      next: (response) => {
        if(response){
          this.clearStorage();
        }
      }
    });
  }

  public clearStorage(): void {
    this.updateCurrentUser(null);
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    this.router.navigate(['/signin']);
  }
  
  private logout(): Observable<boolean> {
    return this.httpClient.post<void>(`${this.apiUrl}/logout`, {}).pipe(
      map(()=>{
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