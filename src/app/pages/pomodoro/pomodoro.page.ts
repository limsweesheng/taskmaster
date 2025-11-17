import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pomodoro',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './pomodoro.page.html',
  styleUrls: ['./pomodoro.page.scss']
})
export class PomodoroPage implements OnInit {

  timeLeft: number = 25 * 60;
  isRunning: boolean = false;
  interval: any;

  playMusic: boolean = false;
  audio!: HTMLAudioElement;

  ngOnInit() {
    this.audio = new Audio('assets/sounds/lofi.mp3');
    this.audio.loop = true;
  }

  get formattedTime(): string {
    const m = Math.floor(this.timeLeft / 60).toString().padStart(2, '0');
    const s = (this.timeLeft % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;

    this.interval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
      } else {
        this.pause();
      }
    }, 1000);

    if (this.playMusic) {
      this.audio.play().catch(() => {});
    }
  }

  pause() {
    this.isRunning = false;
    clearInterval(this.interval);
    this.audio.pause();
  }

  reset() {
    this.pause();
    this.timeLeft = 25 * 60;
  }

  toggleMusic() {
    if (this.playMusic) {
      this.audio.play().catch(() => {});
    } else {
      this.audio.pause();
    }
  }
}
