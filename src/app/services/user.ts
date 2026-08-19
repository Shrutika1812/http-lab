import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, Post } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http    = inject(HttpClient);
  private baseUrl = 'https://jsonplaceholder.typicode.com';

  // ══ READ ══════════════════════════════════════════════════════════════════

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.baseUrl}/users`);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`);
  }

  getPostsByUser(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.baseUrl}/users/${userId}/posts`);
  }

  getPostsPaginated(userId: number, limit: number = 5): Observable<Post[]> {
    const params = new HttpParams()
      .set('userId', userId.toString())
      .set('_limit', limit.toString());
    return this.http.get<Post[]>(`${this.baseUrl}/posts`, { params });
  }

  // ══ CREATE ════════════════════════════════════════════════════════════════

  // Omit<User, 'id'> = User type but WITHOUT the id field.
  // We don't send an id — the server assigns it.
  createUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(
      `${this.baseUrl}/users`,
      user   // ← second argument is the request body (serialised to JSON automatically)
    );
  }

  createPost(post: Omit<Post, 'id'>): Observable<Post> {
    return this.http.post<Post>(`${this.baseUrl}/posts`, post);
  }

  // ══ UPDATE (full replace) ══════════════════════════════════════════════

  // PUT replaces the ENTIRE resource with the new data.
  // If you omit a field, it gets deleted on the server.
  updateUser(id: number, user: Omit<User, 'id'>): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/users/${id}`, user);
  }

  // ══ UPDATE (partial) ══════════════════════════════════════════════════

  // PATCH updates only the fields you send.
  // Partial<User> means all User fields become optional.
  patchUser(id: number, changes: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.baseUrl}/users/${id}`, changes);
  }

  // ══ DELETE ════════════════════════════════════════════════════════════════

  // DELETE returns void — there's no body in the response
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/users/${id}`);
  }

  // ══ UTILITIES ════════════════════════════════════════════════════════════

  getProtectedResource(token: string): Observable<User[]> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type':  'application/json'
    });
    return this.http.get<User[]>(`${this.baseUrl}/users`, { headers });
  }

  getUserWithFullResponse(id: number) {
    return this.http.get<User>(`${this.baseUrl}/users/${id}`, {
      observe: 'response'
    });
  }
}
