import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonBadge,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonRow,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  bookOutline,
  checkmarkCircleOutline,
  chevronForwardOutline,
  clipboardOutline,
  documentTextOutline,
  homeOutline,
  notificationsOutline,
  settingsOutline,
} from 'ionicons/icons';

import { DashboardCardComponent } from '../components/dashboard-card/dashboard-card.component';
import { TabBarComponent } from '../components/tab-bar/tab-bar.component';
import { InspectionStore } from '../stores/inspection.store';
import { SettingsStore } from '../stores/settings.store';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonBadge,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonIcon,
    IonRow,
    IonToolbar,
    DashboardCardComponent,
    TabBarComponent,
  ],
})
export class HomePage implements OnInit {
  private readonly router = inject(Router);
  readonly store = inject(InspectionStore);
  readonly settings = inject(SettingsStore);

  constructor() {
    addIcons({
      bookOutline,
      checkmarkCircleOutline,
      chevronForwardOutline,
      clipboardOutline,
      documentTextOutline,
      homeOutline,
      notificationsOutline,
      settingsOutline,
    });
  }

  ngOnInit(): void {
    this.store.load();
  }

  openPage(url: string): void {
    this.router.navigateByUrl(url);
  }
}
