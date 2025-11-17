import { Component, OnInit, OnDestroy } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { TasksService, Task } from '../../services/tasks.service';
import { Subscription } from 'rxjs';
import { MonetizationService } from '../../services/monetization.service';
import { Router } from '@angular/router';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './analytics.page.html',
  styleUrls: ['./analytics.page.scss'],
})
export class AnalyticsPage implements OnInit, OnDestroy {
  
  tasks: Task[] = [];
  total = 0;
  completed = 0;
  completionRate = 0;

  pieChart: any = null;
  barChart: any = null;

  sub: Subscription | null = null;

  isPro = false;
  isLoadingAnalytics = true;

  constructor(
    private tasksService: TasksService,
    private monet: MonetizationService,
    private router: Router
  ) {}

  // -----------------------------------------
  // LIFE CYCLE
  // -----------------------------------------
  async ngOnInit() {
    this.isPro = await this.monet.getIsPro();

    if (this.isPro) {
      this.loadAnalytics();
    } else {
      this.isLoadingAnalytics = false;
    }
  }

  async ionViewWillEnter() {
    this.isPro = await this.monet.getIsPro();

    if (this.isPro) {
      this.loadAnalytics();
    } else {
      this.isLoadingAnalytics = false;
    }
  }

  // DESTROY charts + unsubscribe when leaving tab
  ionViewWillLeave() {
    if (this.pieChart) {
      this.pieChart.destroy();
      this.pieChart = null;
    }

    if (this.barChart) {
      this.barChart.destroy();
      this.barChart = null;
    }

    if (this.sub) {
      this.sub.unsubscribe();
      this.sub = null;
    }
  }

  ngOnDestroy() {
    // Fallback cleanup
    if (this.pieChart) this.pieChart.destroy();
    if (this.barChart) this.barChart.destroy();
    if (this.sub) this.sub.unsubscribe();
  }

  // -----------------------------------------
  // ANALYTICS LOADING
  // -----------------------------------------
  loadAnalytics() {
    this.isLoadingAnalytics = true;

    this.sub = this.tasksService.getTasks().subscribe({
      next: tasks => {
        this.tasks = tasks;
        this.computeStats();
        this.loadCharts();
        this.isLoadingAnalytics = false;
      },
      error: () => {
        this.isLoadingAnalytics = false;
        this.presentError('Failed to load analytics data.');
      }
    });
  }

  async presentError(message: string) {
    const toast = document.createElement('ion-toast');
    toast.message = message;
    toast.duration = 2000;
    toast.color = 'danger';
    document.body.appendChild(toast);
    await toast.present();
  }

  // -----------------------------------------
  // CALCULATE STATS
  // -----------------------------------------
  computeStats() {
    this.total = this.tasks.length;
    this.completed = this.tasks.filter(t => t.completed).length;
    this.completionRate =
      this.total === 0 ? 0 : Math.round((this.completed / this.total) * 100);
  }

  // -----------------------------------------
  // CHART RENDERING
  // -----------------------------------------
  loadCharts() {
    // Delay ensures <canvas> is available
    setTimeout(() => {
      this.loadPieChart();
      this.loadBarChart();
    }, 50);
  }

  loadPieChart() {
    if (this.pieChart) this.pieChart.destroy();

    this.pieChart = new Chart('pieChart', {
      type: 'pie',
      data: {
        labels: ['Completed', 'Pending'],
        datasets: [
          { 
            data: [this.completed, this.total - this.completed] 
          }
        ]
      }
    });
  }

  loadBarChart() {
    if (this.barChart) this.barChart.destroy();

    const monthly = Array(12).fill(0);

    this.tasks.forEach(t => {
      if (t.createdAt) {
        const d = new Date(t.createdAt);
        monthly[d.getMonth()]++;
      }
    });

    this.barChart = new Chart('barChart', {
      type: 'bar',
      data: {
        labels: [
          'Jan','Feb','Mar','Apr','May','Jun',
          'Jul','Aug','Sep','Oct','Nov','Dec'
        ],
        datasets: [
          {
            label: 'Tasks Created',
            data: monthly
          }
        ]
      }
    });
  }

  // -----------------------------------------
  // UPGRADE
  // -----------------------------------------
  goToUpgrade() {
    this.router.navigate(['/upgrade']);
  }

}
