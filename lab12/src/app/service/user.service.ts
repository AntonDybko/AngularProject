import { Injectable } from "@angular/core";
import { map, Observable, of } from "rxjs";
import { UserResponseDto } from "./dto/user.response.dto";
import { HttpClient } from "@angular/common/http";


@Injectable({
    providedIn: 'root',
})
export class UserService {
    private apiUrl = "http://localhost:3000"

    public constructor(
        private httpClient: HttpClient
    ) {
    }

    getUser(): Observable<UserResponseDto | null> {
        return this.httpClient.get<UserResponseDto[]>(`${this.apiUrl}/users`)
        .pipe(
            map(response => {
                return response[0];
            }),
        )
    }
}