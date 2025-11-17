import { Injectable } from '@angular/core';
import { Share } from '@capacitor/share';

@Injectable({ providedIn: 'root' })
export class ShareService {

  constructor() {}

  async shareText() {
    await Share.share({
      title: "Share This",
      text: "Hey! Check out this cool content from my Ionic app.",
      url: "https://example.com",
      dialogTitle: "Share with"
    });
  }
}
