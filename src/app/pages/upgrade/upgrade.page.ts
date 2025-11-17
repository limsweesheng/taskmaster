import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { MonetizationService } from '../../services/monetization.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upgrade',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './upgrade.page.html',
  styleUrls: ['./upgrade.page.scss']
})
export class UpgradePage {

  isProcessing = false; // ⭐ For button loading state

  constructor(
    private monet: MonetizationService,
    private toast: ToastController,
    private router: Router
  ) {}

  async upgrade() {
    this.isProcessing = true;

    await this.monet.setIsPro(true);

    const t = await this.toast.create({
      message: '🎉 Pro Unlocked!',
      duration: 1500,
      color: 'success'
    });
    t.present();

    this.isProcessing = false;

    this.router.navigate(['/settings']);
  }

  async restore() {
    const isPro = await this.monet.getIsPro();
    const t = await this.toast.create({
      message: isPro ? 'Already Pro!' : 'No previous purchase found',
      duration: 1500,
      color: isPro ? 'success' : 'medium'
    });
    t.present();
  }

  async resetFlag() {
    await this.monet.clearIsPro();
    const t = await this.toast.create({
      message: 'Pro flag cleared',
      duration: 1500,
      color: 'danger'
    });
    t.present();
  }
}
