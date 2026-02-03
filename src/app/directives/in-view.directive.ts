import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, EventEmitter, Inject, Input, OnDestroy, OnInit, Output, PLATFORM_ID } from '@angular/core';

@Directive({
    selector: '[appInView]',
    standalone: true
})
export class InViewDirective implements OnInit, OnDestroy {
    @Input() threshold = 0.1;
    @Input() rootMargin = '0px 0px -50px 0px';
    @Output() inView = new EventEmitter<boolean>();

    private observer: IntersectionObserver | null = null;
    private isBrowser: boolean;
    private hasTriggered = false;

    constructor(
        private element: ElementRef,
        @Inject(PLATFORM_ID) platformId: Object
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnInit() {
        if (!this.isBrowser) {
            // SSR da darhol ko'rsatish
            this.inView.emit(true);
            return;
        }

        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.hasTriggered) {
                        this.hasTriggered = true;
                        this.inView.emit(true);
                    }
                });
            },
            {
                threshold: this.threshold,
                rootMargin: this.rootMargin
            }
        );

        this.observer.observe(this.element.nativeElement);
    }

    ngOnDestroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}
