import { Component, inject } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StarRating } from './star-rating';

@Component({
  selector: 'app-review-form',
  imports: [ReactiveFormsModule, StarRating, JsonPipe],
  template: `
    <main>
      <h1>Ton avis</h1>
      <form [formGroup]="form">
        <p><input formControlName="comment" placeholder="Commentaire" /></p>
        <app-star-rating formControlName="rating" />
        @if (form.controls.rating.touched && form.controls.rating.hasError('required')) {
          <p class="error" data-testid="rating-error">La note est obligatoire.</p>
        }
      </form>
      <pre data-testid="value">{{ form.getRawValue() | json }}</pre>
    </main>
  `,
})
export class ReviewForm {
  readonly form = inject(NonNullableFormBuilder).group({
    comment: [''],
    rating: [3 as number | null, Validators.required],
  });
}
