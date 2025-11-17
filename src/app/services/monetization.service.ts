import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Auth } from '@angular/fire/auth';
import { inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MonetizationService {

  private _storage: Storage | null = null;
  private auth = inject(Auth);

  constructor() {
    this.init();
  }

  async init() {
    if (!this._storage) {
      const storage = new Storage({
        name: '__taskmasterdb',
        storeName: 'monetization'
      });
      this._storage = await storage.create();
    }
  }

  // Get unique key based on logged-in user
  private getUserKey() {
    const user = this.auth.currentUser;
    return user ? `isPro_${user.uid}` : 'isPro_guest';
  }

  async setIsPro(value: boolean) {
    await this.init();
    await this._storage!.set(this.getUserKey(), value);
  }

  async getIsPro(): Promise<boolean> {
    await this.init();
    return (await this._storage!.get(this.getUserKey())) === true;
  }

  async clearIsPro() {
    await this.init();
    await this._storage!.remove(this.getUserKey());
  }
}
