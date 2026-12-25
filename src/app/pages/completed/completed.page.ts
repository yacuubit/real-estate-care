import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { InspectionListComponent } from '../../components/inspection-list/inspection-list.component';
import { TabBarComponent } from '../../components/tab-bar/tab-bar.component';

@Component({
  selector: 'app-completed',
  templateUrl: './completed.page.html',
  imports: [
    InspectionListComponent,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    RouterLink,
    TabBarComponent,
  ],
})
export class CompletedPage {}
