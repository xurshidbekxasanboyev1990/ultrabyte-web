import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <div class="dashboard">
      <h1 class="page-title">Dashboard</h1>
      <p class="page-desc">Portfolio statistikasi va tezkor harakatlar</p>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-card__icon stat-card__icon--blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
          </div>
          <div class="stat-card__info">
            <span class="stat-card__value">{{ stats().totalProjects }}</span>
            <span class="stat-card__label">Loyihalar</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card__icon stat-card__icon--purple">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <div class="stat-card__info">
            <span class="stat-card__value">{{ stats().totalFaqs }}</span>
            <span class="stat-card__label">FAQ Savollar</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card__icon stat-card__icon--green">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </div>
          <div class="stat-card__info">
            <span class="stat-card__value">{{ stats().totalMessages }}</span>
            <span class="stat-card__label">Jami xabarlar</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-card__icon stat-card__icon--orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
          </div>
          <div class="stat-card__info">
            <span class="stat-card__value">{{ stats().unreadMessages }}</span>
            <span class="stat-card__label">O'qilmagan</span>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <h2 class="section-title">Tezkor harakatlar</h2>
      <div class="actions-grid">
        <a routerLink="/admin/projects" class="action-card">
          <div class="action-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
          <span>Yangi loyiha</span>
        </a>

        <a routerLink="/admin/faqs" class="action-card">
          <div class="action-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
          <span>Yangi FAQ</span>
        </a>

        <a routerLink="/admin/messages" class="action-card">
          <div class="action-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </div>
          <span>Xabarlarni ko'rish</span>
        </a>

        <a routerLink="/" class="action-card">
          <div class="action-card__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </div>
          <span>Saytni ko'rish</span>
        </a>
      </div>

      <!-- Recent Messages -->
      @if (recentMessages().length > 0) {
        <h2 class="section-title">So'nggi xabarlar</h2>
        <div class="messages-list">
          @for (msg of recentMessages(); track msg.id) {
            <div class="message-item" [class.unread]="!msg.isRead">
              <div class="message-item__avatar">
                {{ msg.name.charAt(0).toUpperCase() }}
              </div>
              <div class="message-item__content">
                <div class="message-item__header">
                  <span class="message-item__name">{{ msg.name }}</span>
                  <span class="message-item__email">{{ msg.email }}</span>
                </div>
                <p class="message-item__text">{{ msg.message }}</p>
              </div>
              @if (!msg.isRead) {
                <span class="message-item__badge">Yangi</span>
              }
            </div>
          }
        </div>
        <a routerLink="/admin/messages" class="view-all">Barcha xabarlar →</a>
      }
    </div>
  `,
    styleUrl: './dashboard.scss'
})
export class Dashboard {
    private dataService = inject(DataService);

    stats = () => this.dataService.getStats();

    recentMessages = () => this.dataService.messages().slice(0, 3);
}
