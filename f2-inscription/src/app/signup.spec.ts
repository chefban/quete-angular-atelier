import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { vi } from 'vitest';
import { SignupForm } from './signup-form';
import { UserApi } from './user-api';

describe('Inscription (tests d\'acceptation)', () => {
  let api: { isTaken: ReturnType<typeof vi.fn>; register: ReturnType<typeof vi.fn> };
  let register$: Subject<void>;
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  function setup() {
    register$ = new Subject<void>();
    api = {
      isTaken: vi.fn((u: string) => of(['admin', 'ada'].includes(u))),
      register: vi.fn(() => register$),
    };
    TestBed.configureTestingModule({ providers: [{ provide: UserApi, useValue: api }] });
    const fixture = TestBed.createComponent(SignupForm);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const $ = (id: string) => el.querySelector<HTMLInputElement>(`[data-testid="${id}"]`);
    const type = (id: string, v: string, wait = 0) => {
      const i = $(id)!; i.value = v; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('blur'));
      vi.advanceTimersByTime(wait); fixture.detectChanges();
    };
    const has = (id: string) => { fixture.detectChanges(); return !!$(id); };
    const fillValid = () => {
      type('username', 'grace', 400);
      type('email', 'grace@exemple.fr');
      type('password', 'motdepasse1');
      type('confirm', 'motdepasse1');
      $('terms')!.click();
      fixture.detectChanges();
    };
    const submit = () => { $('submit')!.click(); fixture.detectChanges(); };
    return { fixture, $, type, has, fillValid, submit, form: fixture.componentInstance.form };
  }

  it('affiche toutes les erreurs quand on envoie un formulaire vide', () => {
    const { has, submit } = setup();
    submit();
    for (const id of ['err-username-required', 'err-email-required', 'err-password-required', 'err-terms']) expect(has(id), id).toBe(true);
    expect(api.register).not.toHaveBeenCalled();
  });

  it('valide longueurs, format et correspondance des mots de passe', () => {
    const { type, has } = setup();
    type('username', 'ab', 400);
    type('email', 'pas-un-email');
    type('password', 'court');
    type('confirm', 'autre');
    expect(has('err-username-minlength')).toBe(true);
    expect(has('err-email-format')).toBe(true);
    expect(has('err-password-minlength')).toBe(true);
    expect(has('err-mismatch')).toBe(true);
  });

  it('vérifie le pseudo de façon asynchrone, 400 ms après la dernière frappe', () => {
    const { type, has, form } = setup();
    type('username', 'ad', 100);
    type('username', 'ada', 399);
    expect(api.isTaken).not.toHaveBeenCalled();
    expect(form.controls.username.pending).toBe(true);
    vi.advanceTimersByTime(1);
    expect(api.isTaken).toHaveBeenCalledTimes(1);
    expect(api.isTaken).toHaveBeenCalledWith('ada');
    expect(has('err-username-taken')).toBe(true);
  });

  it('envoie username, email et password, désactive le bouton, puis réinitialise', () => {
    const { fillValid, submit, $, has, form, fixture } = setup();
    fillValid();
    expect(form.valid).toBe(true);
    submit();
    expect(api.register).toHaveBeenCalledWith({ username: 'grace', email: 'grace@exemple.fr', password: 'motdepasse1' });
    expect($('submit')!.disabled).toBe(true);
    register$.next(); register$.complete();
    fixture.detectChanges();
    expect(has('success')).toBe(true);
    expect($('submit')!.disabled).toBe(false);
    expect(form.getRawValue()).toEqual({ username: '', email: '', passwords: { password: '', confirm: '' }, terms: false });
  });
});
