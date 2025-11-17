import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import {
  provideIonicAngular,
  IonicRouteStrategy
} from '@ionic/angular/standalone';
import { RouteReuseStrategy } from '@angular/router';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';

// ⭐ ADD THIS: Ionicons manual registration
import { addIcons } from 'ionicons';
import {
  listOutline,
  timerOutline,
  calendarOutline,
  barChartOutline,
  settingsOutline
} from 'ionicons/icons';

// Register icons so <ion-icon name="xxx-outline"> works
addIcons({
  'list-outline': listOutline,
  'timer-outline': timerOutline,
  'calendar-outline': calendarOutline,
  'bar-chart-outline': barChartOutline,
  'settings-outline': settingsOutline
});

// ⭐ NOW BOOTSTRAP APPLICATION
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideIonicAngular(),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },

    // Firebase
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
});
