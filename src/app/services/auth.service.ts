import { Injectable } from '@angular/core';
import { Auth, authState, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from '@angular/fire/auth';
import { Observable, firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private auth: Auth) {}

  // Observable auth state
  getAuthState(): Observable<any> {
    return authState(this.auth);
  }

  // Return the current user object (awaitable)
  async getCurrentUser(): Promise<any> {
    // prefer currentUser if available, otherwise wait for first auth state emission
    const cur = this.auth.currentUser;
    if (cur) return cur;
    const u = await firstValueFrom(this.getAuthState());
    return u;
  }

  // register / login / logout
  register(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  logout() {
    return signOut(this.auth);
  }
}
