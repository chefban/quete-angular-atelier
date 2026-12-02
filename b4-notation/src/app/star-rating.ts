import { Component, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-star-rating',
  providers: [{ provide: NG_VALUE_ACCESSOR, useClass: StarRating, multi: true }],
  template: `
    @for (n of stars; track n) {
      <button type="button" class="ghost" data-testid="star" [attr.aria-pressed]="n <= value()"
              [disabled]="disabled()" (click)="select(n)">{{ n <= value() ? '★' : '☆' }}</button>
    }
    <button type="button" class="ghost" data-testid="clear" [disabled]="disabled()" (click)="select(0)">Effacer</button>
  `,
  host: { '(focusout)': 'touched()' },
})
export class StarRating implements ControlValueAccessor {
  readonly stars = [1, 2, 3, 4, 5];
  readonly value = signal(0);
  readonly disabled = signal(false);
  private onChange: (v: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  select(n: number) {
    this.value.set(n);
    this.onChange(n || null);
  }

  touched() {}

  writeValue(v: number | null): void { this.value.set(v ?? 0); }
  registerOnChange(fn: (v: number | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void {}
  setDisabledState(d: boolean): void { this.disabled.set(d); }
}
