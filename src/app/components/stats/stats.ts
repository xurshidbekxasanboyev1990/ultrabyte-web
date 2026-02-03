import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { statsAnimation } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  current: number;
}

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, InViewDirective],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
  animations: [statsAnimation]
})
export class Stats implements OnDestroy {
  stats: Stat[] = [
    { value: 30, suffix: '+', label: 'Yakunlangan loyihalar', current: 0 },
    { value: 1.5, suffix: '+', label: 'Yillik tajriba', current: 0 },
    { value: 5, suffix: '+', label: "O'quvchilarim", current: 0 },
    { value: 25, suffix: '+', label: 'Mamnun mijozlar', current: 0 }
  ];

  isVisible = false;
  private animationFrameId: number | null = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  onInView() {
    if (!this.isVisible) {
      this.isVisible = true;
      if (this.isBrowser) {
        this.animateCounters();
      } else {
        this.stats = this.stats.map(stat => ({ ...stat, current: stat.value }));
      }
    }
  }

  ngOnDestroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private animateCounters() {
    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      this.stats = this.stats.map(stat => ({
        ...stat,
        current: Number((stat.value * easeOutQuart).toFixed(1))
      }));

      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(animate);
      }
    };

    this.animationFrameId = requestAnimationFrame(animate);
  }

  formatNumber(num: number): string {
    return num % 1 === 0 ? num.toString() : num.toFixed(1);
  }
}
