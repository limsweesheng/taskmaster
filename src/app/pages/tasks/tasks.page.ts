import { Component, OnInit } from '@angular/core';
import { IonicModule, ModalController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { TasksService, Task } from '../../services/tasks.service';
import { AddTaskModal } from './add-task.modal';

import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule, AddTaskModal],
  templateUrl: './tasks.page.html',
})
export class TasksPage implements OnInit {
  tasks: Task[] = [];
  isLoading = true;
  sub!: Subscription;

  constructor(
    private tasksService: TasksService,
    private modalCtrl: ModalController,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTasks();
    LocalNotifications.requestPermissions().catch(() => {});
  }

  // ⭐ Load tasks with loading + error handling
  loadTasks() {
    this.sub = this.tasksService.getTasks().subscribe({
      next: (list) => {
        this.tasks = list;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.presentError('Failed to load tasks.');
      }
    });
  }

  // ⭐ Toast error
  async presentError(message: string) {
    const toast = document.createElement('ion-toast');
    toast.message = message;
    toast.duration = 2000;
    toast.color = 'danger';
    document.body.appendChild(toast);
    await toast.present();
  }

  async openAddModal() {
    const modal = await this.modalCtrl.create({ component: AddTaskModal });
    await modal.present();
    const { data } = await modal.onWillDismiss();

    if (data) {
      try {
        await this.tasksService.addTask(data);
      } catch (err) {
        this.presentError('Failed to add task.');
      }
    }
  }

  toggleComplete(task: Task) {
    this.tasksService.toggleComplete(task.id!, !task.completed).catch(() => {
      this.presentError('Unable to update task.');
    });
  }

  async deleteTask(task: Task) {
    const alert = await this.alertCtrl.create({
      header: 'Delete?',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          handler: async () => {
            try {
              await this.tasksService.deleteTask(task.id!);
            } catch (err) {
              this.presentError('Failed to delete task.');
            }
          }
        }
      ]
    });
    await alert.present();
  }

  // ⭐ NAVIGATION FIX (Android Friendly)
  openTaskDetails(task: Task) {
    const encoded = encodeURIComponent(JSON.stringify(task));
    this.router.navigate(['/tabs/task-details', encoded]);
  }
}
