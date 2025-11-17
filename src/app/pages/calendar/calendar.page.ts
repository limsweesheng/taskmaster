import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { TasksService, Task } from '../../services/tasks.service';
import { Observable } from 'rxjs';

import { Share } from '@capacitor/share';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './calendar.page.html',
  styleUrls: ['./calendar.page.scss'],
})
export class CalendarPage implements OnInit {
  currentDate = new Date();
  weeks: any[] = [];
  selectedDate: Date | null = null;

  tasks$!: Observable<Task[]>;
  tasksList: Task[] = [];

  constructor(private tasksService: TasksService) {}

  async ngOnInit() {
    this.tasks$ = this.tasksService.getTasks();
    this.tasks$.subscribe(t => (this.tasksList = t));

    this.generateCalendar();

    // ❗ Ask Android (Capacitor) permission once
    try {
      await LocalNotifications.requestPermissions();
    } catch {}

    // ❗ Ask browser permission once
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }

  // ----------- Calendar Functions -------------
  generateCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendar: any[] = [];
    let week: any[] = [];

    for (let i = 0; i < firstDay; i++) week.push(null);

    for (let day = 1; day <= daysInMonth; day++) {
      week.push(new Date(year, month, day));
      if (week.length === 7) {
        calendar.push(week);
        week = [];
      }
    }

    if (week.length > 0) calendar.push(week);

    this.weeks = calendar;
  }

  prevMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  nextMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  selectDate(date: Date | null) {
    if (!date) return;
    this.selectedDate = date;
  }

  hasTask(date: Date | null) {
    if (!date) return false;
    const ds = date.toDateString();
    return this.tasksList.some(
      t => t.dueDate && new Date(t.dueDate).toDateString() === ds
    );
  }

  getTasksForSelectedDate() {
    if (!this.selectedDate) return [];
    const ds = this.selectedDate.toDateString();
    return this.tasksList.filter(
      t => t.dueDate && new Date(t.dueDate).toDateString() === ds
    );
  }

  // ----------- REMIND ME FUNCTION (Android + Browser) -------------
  async remindTask(task: Task) {
  // Browser permission
  if ('Notification' in window && Notification.permission !== 'granted') {
    const browserPerm = await Notification.requestPermission();
    if (browserPerm !== 'granted') {
      alert("Browser blocked notifications.");
      return;
    }
  }

  // Capacitor (Android) permission
  const perm = await LocalNotifications.requestPermissions();
  const granted =
    (perm as any).display === "granted" ||
    (perm as any).value === "granted" ||
    (perm as any).granted === true;

  if (!granted) {
    alert("Enable notification permission first.");
    return;
  }

  const fireAt = new Date(Date.now() + 5000);

  // Schedule mobile notification
  await LocalNotifications.schedule({
    notifications: [
      {
        id: Date.now(),
        title: "Task Reminder",
        body: `Reminder: ${task.title}`,
        schedule: { at: fireAt },
        sound: "default",
      },
    ],
  });

  // Show browser popup notification
  if ('Notification' in window) {
    new Notification("Task Reminder", {
      body: `Reminder: ${task.title}`,
      icon: "assets/icon/icon.png"
    });
  }

  alert(`Reminder set for "${task.title}" at ${fireAt.toLocaleTimeString()}`);
}


  // ----------- SHARE TASKS -------------
  async shareSelectedTasks() {
    const tasks = this.getTasksForSelectedDate();

    if (!this.selectedDate || tasks.length === 0) {
      alert("No tasks to share for this day.");
      return;
    }

    const formatted = tasks.map(t => `• ${t.title}`).join("\n");

    await Share.share({
      title: "Tasks for Today",
      text: `Tasks for ${this.selectedDate.toDateString()}:\n\n${formatted}`,
      dialogTitle: "Share your tasks",
    });
  }
}
