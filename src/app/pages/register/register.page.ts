import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './register.page.html',
})
export class RegisterPage {

  email = '';
  password = '';
  confirm = '';
  isLoading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController
  ) {}

  async register() {
    if (!this.email || !this.password || !this.confirm) {
      return this.showToast("Please fill in all fields", "warning");
    }

    if (this.password !== this.confirm) {
      return this.showToast("Passwords do not match", "danger");
    }

    this.isLoading = true;

    try {
      const ok = await this.auth.register(this.email, this.password);

      if (ok) {
        this.showToast("Account created successfully!", "success");
        this.router.navigate(['/login']);
      }
    } catch (err) {
      this.showToast("Registration failed", "danger");
    }

    this.isLoading = false;
  }

  async showToast(message: string, color: string) {
    const t = await this.toast.create({
      message,
      duration: 1500,
      color
    });
    t.present();
  }
}
