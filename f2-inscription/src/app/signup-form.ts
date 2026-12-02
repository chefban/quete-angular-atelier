import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { UserApi } from './user-api';

@Component({
  selector: 'app-signup-form',
  imports: [ReactiveFormsModule],
  template: `
    <main>
      <h1>Créer un compte</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <p><label>Pseudo <input data-testid="username" formControlName="username" /></label>
          @if (form.controls.username.pending) { <span class="muted" data-testid="checking">Vérification…</span> }
        </p>
        @if (show(form.controls.username)) {
          @if (form.controls.username.hasError('required')) { <p class="error" data-testid="err-username-required">Pseudo obligatoire.</p> }
          @if (form.controls.username.hasError('minlength')) { <p class="error" data-testid="err-username-minlength">3 caractères minimum.</p> }
          @if (form.controls.username.hasError('taken')) { <p class="error" data-testid="err-username-taken">Ce pseudo est déjà pris.</p> }
        }
        <p><label>E-mail <input data-testid="email" type="email" formControlName="email" /></label></p>
        @if (show(form.controls.email)) {
          @if (form.controls.email.hasError('required')) { <p class="error" data-testid="err-email-required">E-mail obligatoire.</p> }
          @if (form.controls.email.hasError('email')) { <p class="error" data-testid="err-email-format">E-mail invalide.</p> }
        }
        <fieldset formGroupName="passwords">
          <p><label>Mot de passe <input data-testid="password" type="password" formControlName="password" /></label></p>
          @if (show(form.controls.passwords.controls.password) && form.controls.passwords.controls.password.hasError('minlength')) {
            <p class="error" data-testid="err-password-minlength">8 caractères minimum.</p>
          }
          @if (show(form.controls.passwords.controls.password) && form.controls.passwords.controls.password.hasError('required')) {
            <p class="error" data-testid="err-password-required">Mot de passe obligatoire.</p>
          }
          <p><label>Confirmation <input data-testid="confirm" type="password" formControlName="confirm" /></label></p>
          @if (form.controls.passwords.hasError('passwordMismatch') && form.controls.passwords.controls.confirm.touched) {
            <p class="error" data-testid="err-mismatch">Les mots de passe ne correspondent pas.</p>
          }
        </fieldset>
        <p><label><input data-testid="terms" type="checkbox" formControlName="terms" /> J’accepte les conditions</label></p>
        @if (show(form.controls.terms) && form.controls.terms.invalid) { <p class="error" data-testid="err-terms">Tu dois accepter les conditions.</p> }
        <button data-testid="submit" [disabled]="sending()">Créer mon compte</button>
      </form>
      @if (success()) { <p data-testid="success">Compte créé, bienvenue !</p> }
    </main>
  `,
})
export class SignupForm {
  private readonly api = inject(UserApi);
  private readonly fb = inject(FormBuilder);
  readonly sending = signal(false);
  readonly success = signal(false);

  // TODO exigences 1 à 5 : construis le formulaire avec this.fb.nonNullable.group(...)
  readonly form = this.fb.nonNullable.group({
    username: [''],
    email: [''],
    passwords: this.fb.nonNullable.group({ password: [''], confirm: [''] }),
    terms: [false],
  });

  show(c: AbstractControl) { return c.invalid && (c.touched || c.dirty); }

  submit() {
    // TODO exigences 6 et 7
  }
}
