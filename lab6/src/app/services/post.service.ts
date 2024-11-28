import { Injectable } from '@angular/core';
import { Post } from '../post.module';

@Injectable({
    providedIn: 'root',
})  
export class PostService { 
    private storageKey: string = 'posts';
    private pageSize: number = 3;

    getPosts(): Post[] {
        const posts = localStorage.getItem(this.storageKey);
        let parsedPosts: Post[] = posts ? JSON.parse(posts) : [];
        parsedPosts.forEach(post => {
            if (!(post.creationDate instanceof Date)) {
              post.creationDate = new Date(post.creationDate);
            }
            if (!(post.lastUpdateDate instanceof Date)) {
                post.lastUpdateDate = new Date(post.lastUpdateDate);
            }
        });
        return parsedPosts.sort((a, b) => b.creationDate.getTime() - a.creationDate.getTime());
    }

    getPostsPage(page: number): Post[] {
        const posts = this.getPosts();
        const start = (page - 1) * this.pageSize;
        const end = page * this.pageSize;
        return posts.slice(start, end);
    }

    getTotalPages(): number {
        const posts = this.getPosts();
        return Math.ceil(posts.length / this.pageSize);
    }

    savePosts(posts: Post[]): void {
        localStorage.setItem(this.storageKey, JSON.stringify(posts));
    }

    addOrUpdatePost(post: Post): void {
        const posts = this.getPosts();
        const index = posts.findIndex(p => p.id === post.id);
        if (index === -1) {
          posts.push(post);
        } else {
          posts[index] = post;
        }
        this.savePosts(posts);
    }

    removePost(post: Post): void {
        let posts = this.getPosts();
        posts = posts.filter(p => p.id !== post.id);
        this.savePosts(posts);
    }
}