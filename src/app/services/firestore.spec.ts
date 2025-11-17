import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  constructor(private firestore: Firestore, private auth: Auth) {}

  private get userId() {
    return this.auth.currentUser?.uid ?? null;
  }

  getUserTasks(): Observable<any[]> {
    const ref = collection(this.firestore, `users/${this.userId}/tasks`);
    return collectionData(ref, { idField: 'id' }) as Observable<any[]>;
  }

  addTask(task: any) {
    const ref = collection(this.firestore, `users/${this.userId}/tasks`);
    return addDoc(ref, task);
  }

  updateTask(id: string, data: any) {
    const ref = doc(this.firestore, `users/${this.userId}/tasks/${id}`);
    return updateDoc(ref, data);
  }

  deleteTask(id: string) {
    const ref = doc(this.firestore, `users/${this.userId}/tasks/${id}`);
    return deleteDoc(ref);
  }
}
