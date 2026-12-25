import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonContent, IonInput } from '@ionic/angular';
import { AuthStore } from '../../stores/auth.store';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonButton, IonContent, IonInput, ReactiveFormsModule],
})
export class LoginPage {
  private readonly router = inject(Router);
  readonly auth = inject(AuthStore);
  readonly errorMessage = signal('');

  readonly loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: Validators.required }),
    password: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  readonly codeForm = new FormGroup({
    code: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  login(): void {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    const success = this.auth.login(username, password);

    this.errorMessage.set(success ? '' : 'Gebruikersnaam of wachtwoord is onjuist.');
  }

  verifyCode(): void {
    this.codeForm.markAllAsTouched();
    if (this.codeForm.invalid) {
      return;
    }

    if (this.auth.verifyCode(this.codeForm.getRawValue().code)) {
      this.errorMessage.set('');
      this.loginForm.reset();
      this.codeForm.reset();
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } else if (this.auth.code() === '') {
      this.codeForm.reset();
      this.errorMessage.set('Te veel foute pogingen. Log opnieuw in.');
    } else {
      this.errorMessage.set('De code is onjuist.');
    }
  }
}
