import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, of } from "rxjs";
import { JwtAuthenticationResponse } from "./dto/response/jwt.response.dto";
import { SignInRequestDto } from "./dto/request/signin.request.dto";
import { StandardizedResponse } from "./dto/response/standard.response";
import { SignUpRequestDto } from "./dto/request/signup.request.dto";
import { CurrentUser } from "../module/current.user.module";
import { Router } from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { StandardErrorResponse } from "./dto/response/error.response.dto";


@Injectable({
    providedIn: 'root',
})
export class AuthService {
    currentUser = new BehaviorSubject<CurrentUser | null>({
        email: "",
    })
    private currentUserKey = 'current-user';
    private accessTokenKey = 'access-token';
    private refreshTokenKey = 'refresh-token';
    private apiUrl = 'http://localhost:8080/auth';

    constructor(
        private httpClient: HttpClient,
        private router: Router,
        private toastr: ToastrService
    ) {
        const user = localStorage.getItem(this.currentUserKey);
        this.currentUser = new BehaviorSubject<any>(user ? JSON.parse(user) : null);
    }

    getAccessToken(): string | null {
        const token = localStorage.getItem(this.accessTokenKey);
        return token;
    }

    getRefreshToken(): string | null{
        const token = localStorage.getItem(this.refreshTokenKey);
        return token ?? null;
    }

    updateCurrentUser(user: CurrentUser | null): void {
        localStorage.setItem(this.currentUserKey, JSON.stringify(user));
        this.currentUser.next(user);
    }

    signIn(request: SignInRequestDto): Observable<JwtAuthenticationResponse | null> {
        return this.httpClient.post<StandardizedResponse<JwtAuthenticationResponse>>(
            `${this.apiUrl}/signin`,
            request
        ).pipe(
            map(response => {
                this.updateCurrentUser({email: request.email});
                localStorage.setItem(this.accessTokenKey, response.data!.accessToken);
                localStorage.setItem(this.refreshTokenKey, response.data!.refreshToken);
                this.toastr.success(response?.message, `Status ${response?.status}`, { timeOut: 2000} );
                return response.data;
            }),
            catchError((error: StandardErrorResponse) => {
                console.log(error.error)
                if(error.error) {
                    this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
                }
                return of(null);
            })
        )
    }

    signup(request: SignUpRequestDto): Observable<string | null> {
        return this.httpClient.post<StandardizedResponse<string>>(`${this.apiUrl}/signup`, request)
        .pipe(
            map(response => {
                this.toastr.success(response?.message, `Status ${response?.status}`, { timeOut: 2000} );
                return response.data;
            }),
            catchError((error: StandardErrorResponse) => {
                if(error.error) {
                    this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
                }
                return of(null);
            })
        )
    }

    isSignedIn(): boolean {
        const token = localStorage.getItem(this.accessTokenKey);
        return !!token;
    }

    refreshAccessToken(): Observable<JwtAuthenticationResponse | null> {
        const refreshToken = localStorage.getItem(this.refreshTokenKey);

        if (!refreshToken) {
            this.signOut();
            return of(null);
        }
    
        return this.httpClient.post<StandardizedResponse<JwtAuthenticationResponse>>(
          `${this.apiUrl}/refresh`,
          { refreshToken: refreshToken }
        ).pipe(
          map(response => {
            localStorage.setItem(this.accessTokenKey, response.data!.accessToken);
            localStorage.setItem(this.refreshTokenKey, response.data!.refreshToken);
            return response.data;
          }),
          catchError((error: StandardErrorResponse) => {
            if(error.error) {
                this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
                this.signOut();
            }
            return of(null);
          })
        );
    }

    getCurrentUser(): { email: string } | null {
        return this.currentUser.value;
    }

    signOut(): void {
        this.updateCurrentUser(null);
        localStorage.removeItem(this.accessTokenKey);
        localStorage.removeItem(this.refreshTokenKey);
        this.router.navigate(["/signin"])
    }
}  