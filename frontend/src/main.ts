import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    // Use Noop animations to avoid DI factory errors (NG0908)
    provideAnimations(),
  ],
}).catch(err => console.error(err));
// Ensure Zone.js is loaded for Angular change detection
import 'zone.js';


