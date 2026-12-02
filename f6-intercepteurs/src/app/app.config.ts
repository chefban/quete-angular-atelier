import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { fakeBackend } from './fake-backend';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([]),
    // TODO exigence 4 : tes intercepteurs avant fakeBackend
    provideHttpClient(withInterceptors([fakeBackend])),
  ],
};
