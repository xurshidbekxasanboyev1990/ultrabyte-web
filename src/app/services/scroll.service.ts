import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class ScrollService {
    private isBrowser: boolean;

    constructor(
        @Inject(PLATFORM_ID) platformId: Object,
        private router: Router
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
        this.initFragmentScroll();
    }

    private initFragmentScroll() {
        if (!this.isBrowser) return;

        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd)
        ).subscribe(() => {
            const fragment = this.router.url.split('#')[1];
            if (fragment) {
                setTimeout(() => this.scrollToElement(fragment), 100);
            }
        });
    }

    scrollToElement(elementId: string) {
        if (!this.isBrowser) return;

        const element = document.getElementById(elementId);
        if (element) {
            const navbarHeight = 74;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    scrollToTop() {
        if (!this.isBrowser) return;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
