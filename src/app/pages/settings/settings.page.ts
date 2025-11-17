import { Component, OnInit, inject } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { AuthService } from '../../services/auth.service';
import { updatePassword, Auth, onAuthStateChanged } from '@angular/fire/auth';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './settings.page.html',
})
export class SettingsPage implements OnInit {

  userEmail: string | null = null;
  darkMode = false;
  newPassword = '';
  isChangingPassword = false; // ⭐ new loading state

  private authFB = inject(Auth);

  constructor(
    private auth: AuthService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  async ngOnInit() {

    // --- GET USER EMAIL ---
    onAuthStateChanged(this.authFB, user => {
      this.userEmail = user?.email ?? 'Unknown';
    });

    // --- LOAD SAVED DARK MODE SETTING ---
    const saved = await Preferences.get({ key: 'darkMode' });
    this.darkMode = saved.value === 'true';
    this.applyDarkMode(this.darkMode);
  }

  applyDarkMode(enable: boolean) {
    const html = document.documentElement;
    if (enable) html.classList.add('dark');
    else html.classList.remove('dark');
  }

  async toggleDarkMode() {
    this.darkMode = !this.darkMode;
    this.applyDarkMode(this.darkMode);

    await Preferences.set({
      key: 'darkMode',
      value: this.darkMode ? 'true' : 'false'
    });
  }

  async changePassword() {
    if (!this.newPassword.trim()) {
      this.showToast('Password cannot be empty.', 'danger');
      return;
    }

    this.isChangingPassword = true;

    try {
      const user = await this.auth.getCurrentUser();
      if (!user) throw new Error('Not logged in');

      await updatePassword(user, this.newPassword);
      this.showToast('Password updated successfully!', 'success');
      this.newPassword = '';

    } catch (err: any) {
      this.showToast(err.message || 'Failed to update password.', 'danger');
    }

    this.isChangingPassword = false;
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = document.createElement('ion-toast');
    toast.message = message;
    toast.duration = 2000;
    toast.color = color;
    document.body.appendChild(toast);
    await toast.present();
  }

  logout() {
    this.auth.logout().then(() => this.router.navigate(['/login']));
  }
}
