import { Component} from '@angular/core';
import { PostListComponent } from './post-list/post-list.component';
import { PostFormComponent } from './post-form/post-form.component';
import { Post } from './post.module';
import { PostService } from './services/post.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PostListComponent, PostFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  posts: Post[] = [];
  editMode: boolean = false;
  selectedPost: Post = {
    id: '',
    name: '',
    text: '',
    creationDate: new Date(),
    lastUpdateDate: new Date()
  };
  currentPage: number = 1;
  totalPages: number = 0;

  constructor(private postService: PostService) {
    this.loadPosts();
  }

  loadPosts() {
    this.posts = this.postService.getPostsPage(this.currentPage);
    this.totalPages = this.postService.getTotalPages();
  }

  onPostEdit(post: Post){
    this.editMode = true;
    this.selectedPost = {...post};
  }

  onPostRemoved(post: Post) {
    this.postService.removePost(post);
    this.loadPosts();
  }


  onSendInput(post: Post): void {
    this.postService.addOrUpdatePost(post);
    this.loadPosts();
  }

  goToPreviousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadPosts();
    }
  }

  goToNextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadPosts();
    }
  }
}
