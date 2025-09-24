import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app/app';
import { routes } from './app/app.routes';
import 'zone.js';


// (Tùy chọn) Nếu bạn dùng animation của Angular Material, bật async animations:
// import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    // provideAnimationsAsync(), // bật nếu cần
  ],
}).catch(err => console.error(err));
