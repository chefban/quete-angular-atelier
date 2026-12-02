import { CanActivateFn, CanMatchFn, ResolveFn } from '@angular/router';
import { User } from './user-api';

// TODO exigence 1
export const authGuard: CanActivateFn = () => true;

// TODO exigence 3
export const adminGuard: CanMatchFn = () => true;

// TODO exigences 4 et 5
export const userResolver: ResolveFn<User> = () => {
  throw new Error('À implémenter');
};
