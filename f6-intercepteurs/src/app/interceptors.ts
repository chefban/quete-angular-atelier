import { HttpInterceptorFn } from '@angular/common/http';

// TODO exigence 1
export const authInterceptor: HttpInterceptorFn = (req, next) => next(req);

// TODO exigence 2
export const retryInterceptor: HttpInterceptorFn = (req, next) => next(req);

// TODO exigence 3
export const errorInterceptor: HttpInterceptorFn = (req, next) => next(req);

// TODO exigence 4 : l'ordre compte.
export const apiInterceptors: HttpInterceptorFn[] = [];
