import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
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
    username: new FormControl('', { nonNullable: true }),
    password: new FormControl('', { nonNullable: true }),
  });

  readonly codeForm = new FormGroup({
    code: new FormControl('', { nonNullable: true }),
  });

  login(): void {
    const { username, password } = this.loginForm.getRawValue();
    const success = this.auth.login(username, password);

    this.errorMessage.set(success ? '' : 'Gebruikersnaam of wachtwoord is onjuist.');
  }

  verifyCode(): void {
    if (this.auth.verifyCode(this.codeForm.getRawValue().code)) {
      this.errorMessage.set('');
      this.loginForm.reset();
      this.codeForm.reset();
      this.router.navigateByUrl('/home', { replaceUrl: true });
    } else {
      this.errorMessage.set('De code is onjuist.');
    }
  }
}
