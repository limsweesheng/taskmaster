import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [IonicModule],
  template: `<ion-content class="ion-padding"><p>Signing out...</p></ion-content>`
})
export class LogoutPage {
  constructor(private auth: AuthService, private router: Router) {
    this.auth.logout().then(() => this.router.navigate(['/login']));
  }
}
