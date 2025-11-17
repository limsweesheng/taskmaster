import { Component } from '@angular/core';
import { NotificationService } from '../services/notification.service';
import { ShareService } from '../services/share.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {

  constructor(
    private notif: NotificationService,
    private share: ShareService
  ) {}

  async triggerNotification() {
    try {
      await this.notif.scheduleTestNotification();
      console.log("Notification scheduled!");
    } catch (err : any) {
      console.error(err);
      alert('Notification failed: ' + (err.message || err));
    }
  }

  async shareContent() {
    try {
      await this.share.shareText();
    } catch (err : any) {
      console.error(err);
      alert('Share failed: ' + (err.message || err));
    }
  }
}
