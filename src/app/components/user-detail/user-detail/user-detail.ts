import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe, TitleCasePipe, SlicePipe } from '@angular/common';  // ← import AsyncPipe for | async
import { Observable, combineLatest, switchMap } from 'rxjs';
import { map } from 'rxjs/operators';
import { UserService } from '../../../services/user';
import { User, Post } from '../../../models/user.model';


interface UserWithPosts {
  user:  User;
  posts: Post[];
}

@Component({
  selector: 'app-user-detail',
  imports: [AsyncPipe, TitleCasePipe, SlicePipe],  // ← must import AsyncPipe in ng19+ standalone components
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css'
})
export class UserDetail implements OnInit {
  private userService = inject(UserService);

    // ← Just an Observable. No subscribe, no destroy$.
  //   The async pipe in the template handles everything.
  userWithPosts$!: Observable<UserWithPosts>;


  ngOnInit(): void {
    // Demonstrate combining two HTTP calls into one stream.
    // Get user 1 and their posts simultaneously, combine results.
    this.userWithPosts$ = combineLatest({
      user:  this.userService.getUserById(1),
      posts: this.userService.getPostsByUser(1)
    }).pipe(
      map(({ user, posts }) => ({ user, posts: posts.slice(0, 3) })) // first 3 posts
    );
    // combineLatest waits for BOTH observables to emit, then emits the combined value.
  }

}




