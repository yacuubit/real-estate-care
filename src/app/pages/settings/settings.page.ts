import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonTitle,
  IonToggle,
  IonToolbar,
} from '@ionic/angular';
import { TabBarComponent } from '../../components/tab-bar/tab-bar.component';
import { AuthStore } from '../../stores/auth.store';
import { SettingsStore } from '../../stores/settings.store';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonTitle,
    IonToggle,
    IonToolbar,
    ReactiveFormsModule,
    TabBarComponent,
  ],
})
export class SettingsPage {
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly settings = inject(SettingsStore);
  readonly message = signal('');

  readonly form = new FormGroup({
    name: new FormControl(this.settings.name(), {
      nonNullable: true,
      validators: Validators.required,
    }),
    email: new FormControl(this.settings.email(), {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    notifications: new FormControl(this.settings.notifications(), { nonNullable: true }),
    sounds: new FormControl(this.settings.sounds(), { nonNullable: true }),
  });

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.message.set('Niet opgeslagen. Controleer de gemarkeerde velden.');
      return;
    }

    this.settings.save(this.form.getRawValue());
    this.message.set('Instellingen opgeslagen.');
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
