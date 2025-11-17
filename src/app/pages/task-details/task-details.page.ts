import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './task-details.page.html',
  styleUrls: ['./task-details.page.scss'],
})
export class TaskDetailPage {

  task: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const raw = this.route.snapshot.paramMap.get('task');

    try {
      const decoded = decodeURIComponent(raw || "");
      this.task = JSON.parse(decoded);
    } catch (err) {
      console.error("FAILED TO DECODE TASK ❌", err);
      this.task = null;
    }
  }

  goBack() {
    this.router.navigate(['/tabs/tasks']);
  }
}
