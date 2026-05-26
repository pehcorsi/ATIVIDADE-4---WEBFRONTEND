import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { rotas } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    // withComponentInputBinding permite que parâmetros de rota (:ra) sejam
    // injetados via @Input() nos componentes, em vez de precisar usar
    // ActivatedRoute manualmente. Reduz boilerplate.
    provideRouter(rotas, withComponentInputBinding()),
    // withFetch usa a Fetch API nativa em vez de XHR — recomendação atual.
    provideHttpClient(withFetch()),
  ],
}).catch((err) => console.error(err));
