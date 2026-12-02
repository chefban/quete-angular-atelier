import { Component } from '@angular/core';
import { ProductTable } from './product-table';

@Component({ selector: 'app-root', imports: [ProductTable], template: `<app-product-table />` })
export class App {}
