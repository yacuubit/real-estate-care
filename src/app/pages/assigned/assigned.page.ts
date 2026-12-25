import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AlertController,
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { TabBarComponent } from '../../components/tab-bar/tab-bar.component';
import { Inspection } from '../../models/inspection.model';
import { InspectionStore } from '../../stores/inspection.store';

@Component({
  selector: 'app-assigned',
  templateUrl: './assigned.page.html',
  imports: [
    DatePipe,
    IonButton,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    RouterLink,
    TabBarComponent,
  ],
})
export class AssignedPage implements OnInit {
  private readonly alertController = inject(AlertController);
  readonly store = inject(InspectionStore);

  ngOnInit(): void {
    this.store.load();
  }

  async complete(inspection: Inspection): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Inspectie afronden',
      message: `Is de inspectie van ${inspection.property.address} uitgevoerd?`,
      buttons: [
        { text: 'Annuleren', role: 'cancel' },
        { text: 'Afronden', role: 'confirm', handler: () => this.store.complete(inspection.id) },
      ],
    });

    await alert.present();
  }
}
