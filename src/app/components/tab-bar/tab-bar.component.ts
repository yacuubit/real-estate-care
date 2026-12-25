import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { IonIcon, IonLabel, IonTabBar, IonTabButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { bookOutline, documentTextOutline, homeOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab-bar',
  templateUrl: './tab-bar.component.html',
  styleUrls: ['./tab-bar.component.scss'],
  imports: [IonIcon, IonLabel, IonTabBar, IonTabButton],
})
export class TabBarComponent {
  private readonly router = inject(Router);

  @Input() activeTab = 'home';

  constructor() {
    addIcons({ bookOutline, documentTextOutline, homeOutline, settingsOutline });
  }

  // De naam van een tab is gelijk aan de route
  openTab(event: Event): void {
    const { tab } = (event as CustomEvent<{ tab: string }>).detail;
    this.router.navigateByUrl(`/${tab}`);
  }
}
