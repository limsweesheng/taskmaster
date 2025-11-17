import { Component } from '@angular/core';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-task-modal',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './add-task.modal.html'
})
export class AddTaskModal {
  title = '';
  description = '';
  dueDate: string = '';
  isSaving = false;

  constructor(
    private modalCtrl: ModalController,
    private toast: ToastController
  ) {}

  close() { 
    this.modalCtrl.dismiss(); 
  }

  async save() {
    if (!this.title.trim()) {
      const t = await this.toast.create({
        message: 'Title is required',
        color: 'warning',
        duration: 1500
      });
      return t.present();
    }

    this.isSaving = true;

    setTimeout(() => {
      this.modalCtrl.dismiss({
        title: this.title,
        description: this.description,
        dueDate: this.dueDate || null,
        completed: false,
        createdAt: new Date().toISOString()
      });
    }, 400); // slight UX delay

  }
}
