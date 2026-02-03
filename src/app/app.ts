import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { routeAnimation } from './animations/animations';
import { Footer } from './components/footer/footer';
import { Navbar } from './components/navbar/navbar';
import { ScrollTopComponent } from './components/scroll-top/scroll-top';
import { ScrollService } from './services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, ScrollTopComponent],
  template: `
    <!-- Background Glows -->
    <div class="bg-glows">
      <span class="glow glow-1"></span>
      <span class="glow glow-2"></span>
    </div>

    <!-- Navbar -->
    <app-navbar />

    <!-- Main Content -->
    <main [@routeAnimation]="getRouteAnimationData()">
      <router-outlet />
    </main>

    <!-- Footer -->
    <app-footer />

    <!-- Scroll to Top Button -->
    <app-scroll-top />
  `,
  styles: [`
    main {
      margin-top: 74px;
      min-height: calc(100vh - 74px);
    }
  `],
  animations: [routeAnimation]
})
export class App {
  private scrollService = inject(ScrollService);

  getRouteAnimationData() {
    return 'page';
  }
}