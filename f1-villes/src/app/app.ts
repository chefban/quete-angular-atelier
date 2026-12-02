import { Component } from '@angular/core';
import { CitySearch } from './city-search';

@Component({ selector: 'app-root', imports: [CitySearch], template: `<app-city-search />` })
export class App {}
