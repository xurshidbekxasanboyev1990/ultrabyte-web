import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { fadeInUp } from '../../animations/animations';

@Component({
    selector: 'app-scroll-top',
    standalone: true,
    imports: [CommonModule],
    template: `
    @if (isVisible) {
      <button 
        class="scroll-top" 
        (click)="scrollToTop()"
        @fadeInUp
        aria-label="Scroll to top"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    }
  `,
    styles: [`
    .scroll-top {
      position: fixed;
      bottom: 30px;
      right: 30px;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: var(--green);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--bg1);
      box-shadow: 0 4px 20px rgba(18, 227, 139, 0.4);
      transition: all 0.3s ease;
      z-index: 1000;

      &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 30px rgba(18, 227, 139, 0.5);
      }

      &:active {
        transform: translateY(-2px);
      }
    }
  `],
    animations: [fadeInUp]
})
export class ScrollTopComponent {
    isVisible = false;
    private isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    @HostListener('window:scroll')
    onScroll() {
        if (this.isBrowser) {
            this.isVisible = window.scrollY > 400;
        }
    }

    scrollToTop() {
        if (this.isBrowser) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}
