import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({ providedIn: 'root' })
export class NotificationService {

  constructor() {}

  async requestPermission() {
    const result = await LocalNotifications.requestPermissions();
    return result.display === "granted";
  }

  async scheduleTestNotification() {
    const granted = await this.requestPermission();
    if (!granted) {
      throw new Error("Notification permission not granted");
    }

    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1,
          title: "Reminder",
          body: "This is a test notification from your Ionic app.",
          schedule: { at: new Date(Date.now() + 5000) },
        }
      ]
    });
  }
}
