import { Injectable } from '@angular/core';
import { User } from '../module/user.module';
import { RemoveAddressRequest } from '../module/remove-address-request.module';

@Injectable({
    providedIn: 'root',
})  
export class UserService { 
    private storageKey: string = 'posts';

    getUsers(): User[] {
        const users = localStorage.getItem(this.storageKey);
        let parsedPosts: User[] = users ? JSON.parse(users) : [];

        return parsedPosts;
    }

    saveUsers(users: User[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(users));
    }

    addOrUpdateUser(user: User): void {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === user.id);
        if (index === -1) {
          users.push(user);
        } else {
          users[index] = user;
        }
        this.saveUsers(users);
    }

    removeUser(user: User): void {
        let users = this.getUsers();
        users = users.filter(u => u.id !== user.id);
        this.saveUsers(users);
    }

    removeUserAddress(req: RemoveAddressRequest): void {
        let users = this.getUsers();
        const user = users.find(u => u.id === req.userId);

        if (user) {
            user.addresses = user.addresses.filter(a => a.id !== req.addressId);
            this.saveUsers(users);
        }
    }
}