import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../post.module';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [DatePipe, UpperCasePipe],
  providers: [],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss'
})
export class PostListComponent {
  @Input({required: true}) posts?: Post[];
  @Output() postRemoved = new EventEmitter<Post>();
  @Output() editPostPressed = new EventEmitter<Post>();

  removePost(post: Post) {
    this.postRemoved.emit(post);
  }

  editPost(post: Post) {
    this.editPostPressed.emit(post);
  }
}
