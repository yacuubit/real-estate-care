import { Component, OnInit, inject } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { TabBarComponent } from '../../components/tab-bar/tab-bar.component';
import { InspectionStore } from '../../stores/inspection.store';

@Component({
  selector: 'app-knowledge-base',
  templateUrl: './knowledge-base.page.html',
  imports: [
    IonButton,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    TabBarComponent,
  ],
})
export class KnowledgeBasePage implements OnInit {
  readonly store = inject(InspectionStore);

  ngOnInit(): void {
    this.store.load();
  }
}
