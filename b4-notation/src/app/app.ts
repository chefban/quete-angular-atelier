import { Component } from '@angular/core';
import { ReviewForm } from './review-form';

@Component({ selector: 'app-root', imports: [ReviewForm], template: `<app-review-form />` })
export class App {}
