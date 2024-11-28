import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Post } from '../post.module';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss'
})
export class PostFormComponent {
  @Output() sendInput = new EventEmitter<Post>();
  @Output() editModeChanged = new EventEmitter<boolean>();
  @Input({required: true}) post!: Post;
  @Input({required: true}) editMode!: boolean;
  currentYear: number = new Date().getFullYear();
  minYear: number = this.currentYear - 100;
  maxYear: number = this.currentYear;

  onSumbit(form: NgForm){
    if(form.valid) {
      this.editMode = false;
      this.sendInput.emit({
        id: this.post.id ? this.post.id : uuidv4(),
        name: this.post.name,
        text: this.post.text,
        creationDate: this.post.creationDate,
        lastUpdateDate: this.post.lastUpdateDate
      })
      form.reset();
    }
  }

  clearForm(form: NgForm){
    form.reset();
    this.editMode = false;
    this.editModeChanged.emit(this.editMode);
  }
}
