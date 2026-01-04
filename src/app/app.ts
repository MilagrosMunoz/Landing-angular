import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Benefits } from './components/benefits/benefits';
import { Cta } from './components/cta/cta';
import { Footer} from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, Benefits, Cta, Footer ],
  template: `<app-header />
              <main>
                <app-hero />
                <app-benefits /> 
                <app-cta />
              </main>
             <app-footer />`,
})
export class AppComponent {}
