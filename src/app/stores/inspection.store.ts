import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { forkJoin } from 'rxjs';

import { KnowledgeDocument } from '../models/document.model';
import { Inspection } from '../models/inspection.model';
import { InspectionService } from '../services/inspection.services';

interface InspectionState {
  inspections: Inspection[];
  documents: KnowledgeDocument[];
  loading: boolean;
  loaded: boolean;
  errorMessage: string;
}

const initialState: InspectionState = {
  inspections: [],
  documents: [],
  loading: false,
  loaded: false,
  errorMessage: '',
};

export const InspectionStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed((store) => ({
    // Openstaande inspecties, eerstvolgende bovenaan
    assigned: computed(() =>
      store
        .inspections()
        .filter((inspection) => inspection.status === 'assigned')
        .sort((a, b) => Date.parse(a.inspectionDate) - Date.parse(b.inspectionDate))
    ),
    // Uitgevoerde inspecties, nieuwste bovenaan
    completed: computed(() =>
      store
        .inspections()
        .filter((inspection) => inspection.status === 'completed')
        .sort((a, b) => Date.parse(b.inspectionDate) - Date.parse(a.inspectionDate))
    ),
  })),
  withMethods((store, service = inject(InspectionService)) => ({
    // Haalt de gegevens één keer op en bewaart ze in de store
    load(): void {
      if (store.loading() || store.loaded()) {
        return;
      }

      patchState(store, { loading: true, errorMessage: '' });

      forkJoin({
        inspections: service.getInspections(),
        documents: service.getDocuments(),
      }).subscribe({
        next: (data) => patchState(store, { ...data, loading: false, loaded: true }),
        error: () =>
          patchState(store, {
            loading: false,
            errorMessage: 'Gegevens konden niet worden geladen. Controleer of de API draait.',
          }),
      });
    },

    // Zet een openstaande inspectie op uitgevoerd
    complete(id: string): void {
      patchState(store, {
        inspections: store.inspections().map((inspection) =>
          inspection.id === id
            ? { ...inspection, status: 'completed' as const, inspectionDate: new Date().toISOString() }
            : inspection
        ),
      });
    },
  }))
);
