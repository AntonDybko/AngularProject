import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { CurrentUser } from "../module/current.user.module";


@Injectable({
    providedIn: 'root'
})
export class CurrentUserService {
    behaviorSubject$ = new BehaviorSubject<CurrentUser>({
        name: "",
        surname: "",
        mail: ""
    })

    getUser(): CurrentUser {
        return this.behaviorSubject$.value;
    }

    updateUser(user: CurrentUser): void {
        console.log('Updating user:', user);
        this.behaviorSubject$.next(user);
    }
}