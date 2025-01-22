import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { map, Observable } from "rxjs";
import { AuthResponseDto } from "./dto/auth.response.dto";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private accessTokenKey = 'access-token';
    private apiUrl = "http://localhost:3000"

    public constructor(
        private httpClient: HttpClient,
        private router: Router
    ) {
    }

    public getAccessToken(): string | null {
        const token = localStorage.getItem(this.accessTokenKey);
        
        return token;
    }

    public isLoggedIn(): boolean {
        const token = localStorage.getItem(this.accessTokenKey);
        
        return !!token;
    }

    public login(): Observable<string | null> {
        return this.httpClient.get<AuthResponseDto[]>(`${this.apiUrl}/tokens`)
        .pipe(
            map(response => {
                localStorage.setItem(this.accessTokenKey, response[0].token);
                return response[0].token;
            }),
        )
    }

    public logout(): void {
        localStorage.removeItem(this.accessTokenKey);
        this.router.navigate(['/login']);
    }
    
}