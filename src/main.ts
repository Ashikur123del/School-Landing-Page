import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));



// import { bootstrapApplication } from '@angular/platform-browser';
// import {
//   provideHttpClient,
//   withInterceptorsFromDi,
// } from '@angular/common/http';
// import { HTTP_INTERCEPTORS } from '@angular/common/http';

// import { AppComponent } from './app/app.component';
// import { JsonInterceptor } from './app/core/interceptors/json.interceptor';

// bootstrapApplication(AppComponent, {
//   providers: [
//     provideHttpClient(withInterceptorsFromDi()),
//     {
//       provide: HTTP_INTERCEPTORS,
//       useClass: JsonInterceptor,
//       multi: true,
//     },
//   ],
// });
