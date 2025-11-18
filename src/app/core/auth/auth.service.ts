import { inject, Injectable } from '@angular/core';
import { FirebaseError } from '@angular/fire/app';
import {
  Auth,
  createUserWithEmailAndPassword,
  getRedirectResult,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
  user,
  UserCredential,
} from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth: Auth = inject(Auth);

  readonly user$: Observable<User | null> = user(this.auth);

  get currentUser$(): Observable<User | null> {
    return this.user$;
  }

  private provider = new GoogleAuthProvider();

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
    } catch (error) {
      console.error('Error during logout', error);
      throw error; // Re-throw to allow component to handle
    }
  }

  async signinWithEmailAndPassword(
    email: string,
    password: string
  ): Promise<void> {
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
    } catch (error) {
      console.error('Error during signin', error);
      throw error; // Re-throw to allow component to handle
    }
  }

  async signupWithEmailAndPassword(
    email: string,
    password: string
  ): Promise<void> {
    try {
      await createUserWithEmailAndPassword(this.auth, email, password);
    } catch (error) {
      console.error('Error during signup', error);
      throw error; // Re-throw to allow component to handle
    }
  }

  async continueWithGoogle(): Promise<void> {
    try {
      await signInWithRedirect(this.auth, this.provider);
      const result = await getRedirectResult(this.auth);
      if (result) {
        const userCred = GoogleAuthProvider.credentialFromResult(result);
        const token = userCred?.accessToken;
        const user = result.user;
      }
    } catch (error: any) {
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
    }
  }
}
