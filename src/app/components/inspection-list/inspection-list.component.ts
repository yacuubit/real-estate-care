import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { IonButton, IonItem, IonLabel, IonSpinner } from '@ionic/angular';

import { Inspection } from '../../models/inspection.model';
import { InspectionStore } from '../../stores/inspection.store';
import { InspectionDetailComponent } from '../inspection-detail/inspection-detail.component';

@Component({
  selector: 'app-inspection-list',
  standalone: true,
  templateUrl: './inspection-list.component.html',
  styleUrls: ['./inspection-list.component.scss'],
  imports: [DatePipe, IonButton, IonItem, IonLabel, IonSpinner, InspectionDetailComponent],
})
export class InspectionListComponent implements OnInit {
  readonly store = inject(InspectionStore);
  readonly selectedInspection = signal<Inspection | null>(null);

  ngOnInit(): void {
    this.store.load();
  }

  selectInspection(inspection: Inspection): void {
    const selected = this.selectedInspection();

    this.selectedInspection.set(
        selected?.id === inspection.id ? null : inspection
    );
  }
}
