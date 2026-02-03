import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DataService } from '../../services/data.service';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-admin-layout',
    standalone: true,
    imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
    template: `
    <div class="admin">
      <!-- Sidebar -->
      <aside class="sidebar" [class.collapsed]="sidebarCollapsed()">
        <div class="sidebar__header">
          <img src="images/logo.png" alt="Logo" class="sidebar__logo">
          @if (!sidebarCollapsed()) {
            <span class="sidebar__brand">Admin Panel</span>
          }
        </div>

        <nav class="sidebar__nav">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Dashboard</span>
            }
          </a>

          <a routerLink="/admin/projects" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Loyihalar</span>
            }
          </a>

          <a routerLink="/admin/faqs" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>FAQ</span>
            }
          </a>

          <a routerLink="/admin/messages" routerLinkActive="active" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Xabarlar</span>
              @if (unreadCount() > 0) {
                <span class="badge">{{ unreadCount() }}</span>
              }
            }
          </a>
        </nav>

        <div class="sidebar__footer">
          <a routerLink="/" class="nav-item nav-item--back">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Saytga qaytish</span>
            }
          </a>
          <button class="nav-item nav-item--logout" (click)="logout()">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            @if (!sidebarCollapsed()) {
              <span>Chiqish</span>
            }
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <div class="main">
        <!-- Header -->
        <header class="header">
          <button class="toggle-btn" (click)="toggleSidebar()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          <div class="header__right">
            <span class="header__welcome">Xush kelibsiz, Admin!</span>
            <img src="images/profil0.png" alt="Admin" class="header__avatar">
          </div>
        </header>

        <!-- Content -->
        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
    styleUrl: './admin-layout.scss'
})
export class AdminLayout {
    private dataService = inject(DataService);
    private authService = inject(AuthService);

    sidebarCollapsed = signal(false);

    get unreadCount() {
        return () => this.dataService.messages().filter(m => !m.isRead).length;
    }

    toggleSidebar() {
        this.sidebarCollapsed.update(v => !v);
    }

    logout() {
        this.authService.logout();
    }
}
