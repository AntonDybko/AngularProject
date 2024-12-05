import { Injectable } from '@angular/core';
import { User } from '../module/user.module';

@Injectable({
    providedIn: 'root',
})  
export class UserService { 
    private storageKey: string = 'posts';
    private pageSize: number = 3;

    getUsers(): User[] {
        const users = localStorage.getItem(this.storageKey);
        let parsedPosts: User[] = users ? JSON.parse(users) : [];

        return parsedPosts;
    }

    getUsersPage(page: number): User[] {
        const users = this.getUsers();
        const start = (page - 1) * this.pageSize;
        const end = page * this.pageSize;
        return users.slice(start, end);
    }

    getTotalPages(): number {
        const users = this.getUsers();
        return Math.ceil(users.length / this.pageSize);
    }

    saveUsers(users: User[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(users));
    }

    addOrUpdateUser(user: User): void {
        const users = this.getUsers();
        const index = users.findIndex(p => p.id === user.id);
        if (index === -1) {
          users.push(user);
        } else {
          users[index] = user;
        }
        this.saveUsers(users);
    }

    removeUser(user: User): void {
        let users = this.getUsers();
        users = users.filter(p => p.id !== user.id);
        this.saveUsers(users);
    }
}