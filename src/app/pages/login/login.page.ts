import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './login.page.html',
})
export class LoginPage {
  email = '';
  password = '';
  isLoading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController
  ) {}

  async login() {
    if (!this.email || !this.password) {
      this.showToast("Please enter email and password", "warning");
      return;
    }

    this.isLoading = true;

    try {
      const user = await this.auth.login(this.email, this.password);

      if (user) {
        this.showToast("Login successful!", "success");
        this.router.navigate(['/tabs/tasks']);
      }

    } catch (err) {
      this.showToast("Login failed. Check your credentials.", "danger");
    }

    this.isLoading = false;
  }

  goRegister() {
    this.router.navigate(['/register']);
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
