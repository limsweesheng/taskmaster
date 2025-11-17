import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable, of, firstValueFrom } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { AuthService } from './auth.service';

export interface Task {
  id?: string;
  title: string;
  description?: string;
  dueDate?: string | null;
  completed: boolean;
  createdAt?: string;
  userId?: string;
}

@Injectable({ providedIn: 'root' })
export class TasksService {

  constructor(private firestore: Firestore, private auth: AuthService) {}

  // Observable that resolves to current user's tasks (empty array if not logged)
  getTasks(): Observable<Task[]> {
    return this.auth.getAuthState().pipe(
      switchMap(user => {
        if (!user) return of([]);
        const col = collection(this.firestore, `users/${user.uid}/tasks`);
        return collectionData(col, { idField: 'id' }) as Observable<Task[]>;
      })
    );
  }

  // Add task (returns Promise of the created doc ref)
  async addTask(payload: Partial<Task>) {
    const user = await this.auth.getCurrentUser();
    if (!user) throw new Error('User not logged in');
    const col = collection(this.firestore, `users/${user.uid}/tasks`);
    return addDoc(col, {
      ...payload,
      userId: user.uid,
      createdAt: new Date().toISOString()
    });
  }

  async deleteTask(id: string) {
    const user = await this.auth.getCurrentUser();
    if (!user) throw new Error('User not logged in');
    const ref = doc(this.firestore, `users/${user.uid}/tasks/${id}`);
    return deleteDoc(ref);
  }

  async toggleComplete(id: string, completed: boolean) {
    const user = await this.auth.getCurrentUser();
    if (!user) throw new Error('User not logged in');
    const ref = doc(this.firestore, `users/${user.uid}/tasks/${id}`);
    return updateDoc(ref, { completed });
  }
}
