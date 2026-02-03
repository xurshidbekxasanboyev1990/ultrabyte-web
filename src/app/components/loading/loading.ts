import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-loading',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="loading" [class.loading--fullscreen]="fullscreen">
      <div class="loading__spinner">
        <div class="loading__ring"></div>
        <div class="loading__ring"></div>
        <div class="loading__ring"></div>
      </div>
      @if (text) {
        <p class="loading__text">{{ text }}</p>
      }
    </div>
  `,
    styles: [`
    .loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      gap: 16px;

      &--fullscreen {
        position: fixed;
        inset: 0;
        background: var(--bg1);
        z-index: 9999;
      }

      &__spinner {
        position: relative;
        width: 50px;
        height: 50px;
      }

      &__ring {
        position: absolute;
        width: 100%;
        height: 100%;
        border: 3px solid transparent;
        border-top-color: var(--green);
        border-radius: 50%;
        animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;

        &:nth-child(1) {
          animation-delay: -0.45s;
        }

        &:nth-child(2) {
          animation-delay: -0.3s;
          width: 80%;
          height: 80%;
          top: 10%;
          left: 10%;
        }

        &:nth-child(3) {
          animation-delay: -0.15s;
          width: 60%;
          height: 60%;
          top: 20%;
          left: 20%;
        }
      }

      &__text {
        color: var(--muted);
        font-size: 14px;
      }
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `]
})
export class LoadingComponent {
    @Input() fullscreen = false;
    @Input() text = '';
}
