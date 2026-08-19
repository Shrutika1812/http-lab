import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { UserService } from '../../../services/user';
import { User } from '../../../models/user.model';




@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit, OnDestroy {
    userService = inject(UserService);

  users:   User[] = [];
  loading: boolean = false;
  error:   string  = '';

    // ── Unsubscribe pattern ──────────────────────────────────────────────────
  // Subject that we'll complete in ngOnDestroy to cancel all active subscriptions.
  // This prevents memory leaks when the component is removed from the DOM.

  private destroy$ = new Subject<void>();

  ngOnInit(): void {

  }

    loadUsers(): void {
    this.loading = true;
    this.error   = '';

    this.userService.getUsers().pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (users) => {
        this.users   = users;
        this.loading = false;
      },
      error: (err) => {
        this.error   = 'Failed to load users. Please try again.';
        this.loading = false;
        this.loading = false;
        console.error('getUsers error:', err);
      }
    });
  }

    ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    }
  }
