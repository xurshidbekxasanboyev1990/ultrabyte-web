import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
    selector: 'app-admin-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="login-page">
      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="logo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5"></path>
              </svg>
            </div>
            <h1>Admin Panel</h1>
            <p>ultrabyte.uz</p>
          </div>
          
          <form (ngSubmit)="login()" class="login-form">
            @if (error()) {
              <div class="error-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
                {{ error() }}
              </div>
            }
            
            <div class="form-group">
              <label>Username</label>
              <div class="input-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <input 
                  type="text" 
                  [(ngModel)]="username" 
                  name="username" 
                  placeholder="Username kiriting"
                  autocomplete="username"
                  required>
              </div>
            </div>
            
            <div class="form-group">
              <label>Password</label>
              <div class="input-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  [(ngModel)]="password" 
                  name="password" 
                  placeholder="Parol kiriting"
                  autocomplete="current-password"
                  required>
                <button type="button" class="toggle-password" (click)="showPassword.set(!showPassword())">
                  @if (showPassword()) {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  } @else {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  }
                </button>
              </div>
            </div>
            
            <button type="submit" class="login-btn" [disabled]="isLoading()">
              @if (isLoading()) {
                <span class="spinner"></span>
                Tekshirilmoqda...
              } @else {
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                  <polyline points="10 17 15 12 10 7"></polyline>
                  <line x1="15" y1="12" x2="3" y2="12"></line>
                </svg>
                Kirish
              }
            </button>
          </form>
          
          <div class="login-footer">
            <a href="/" class="back-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Bosh sahifaga qaytish
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg1);
      padding: 20px;
    }

    .login-container {
      width: 100%;
      max-width: 420px;
    }

    .login-card {
      background: var(--bg2);
      border: 1px solid var(--stroke);
      border-radius: 24px;
      padding: 40px;
    }

    .login-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .logo {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--green), var(--green2));
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;

      svg {
        width: 32px;
        height: 32px;
        stroke: var(--bg1);
      }
    }

    .login-header h1 {
      font-size: 24px;
      font-weight: 700;
      color: var(--text);
      margin: 0 0 8px;
    }

    .login-header p {
      color: var(--muted);
      font-size: 14px;
      margin: 0;
    }

    .error-message {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 12px;
      color: #ef4444;
      font-size: 14px;
      margin-bottom: 20px;

      svg {
        width: 18px;
        height: 18px;
        flex-shrink: 0;
      }
    }

    .form-group {
      margin-bottom: 20px;

      label {
        display: block;
        font-size: 14px;
        font-weight: 500;
        color: var(--text);
        margin-bottom: 8px;
      }
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;

      svg {
        position: absolute;
        left: 14px;
        width: 20px;
        height: 20px;
        stroke: var(--muted);
        pointer-events: none;
      }

      input {
        width: 100%;
        padding: 14px 14px 14px 46px;
        border-radius: 12px;
        border: 1px solid var(--stroke);
        background: rgba(255, 255, 255, 0.05);
        color: var(--text);
        font-size: 15px;
        font-family: inherit;
        transition: all 0.2s ease;

        &::placeholder {
          color: var(--muted);
        }

        &:focus {
          outline: none;
          border-color: var(--green);
          background: rgba(18, 227, 139, 0.05);
        }
      }
    }

    .toggle-password {
      position: absolute;
      right: 12px;
      background: none;
      border: none;
      padding: 4px;
      cursor: pointer;

      svg {
        position: static;
        width: 20px;
        height: 20px;
        stroke: var(--muted);
        transition: stroke 0.2s;
      }

      &:hover svg {
        stroke: var(--text);
      }
    }

    .login-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 24px;
      border-radius: 12px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      border: none;
      background: var(--green);
      color: var(--bg1);
      font-family: inherit;
      margin-top: 8px;

      svg {
        width: 20px;
        height: 20px;
      }

      &:hover:not(:disabled) {
        background: var(--green2);
        transform: translateY(-2px);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }

    .spinner {
      width: 18px;
      height: 18px;
      border: 2px solid transparent;
      border-top-color: currentColor;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .login-footer {
      margin-top: 24px;
      text-align: center;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--muted);
      font-size: 14px;
      text-decoration: none;
      transition: color 0.2s;

      svg {
        width: 18px;
        height: 18px;
      }

      &:hover {
        color: var(--green);
      }
    }
  `]
})
export class AdminLogin {
    private authService = inject(AuthService);
    private router = inject(Router);

    username = '';
    password = '';
    error = signal('');
    isLoading = signal(false);
    showPassword = signal(false);

    login() {
        if (!this.username || !this.password) {
            this.error.set('Username va parolni kiriting!');
            return;
        }

        this.isLoading.set(true);
        this.error.set('');

        // Simulate network delay
        setTimeout(() => {
            if (this.authService.login(this.username, this.password)) {
                this.router.navigate(['/admin']);
            } else {
                this.error.set('Username yoki parol noto\'g\'ri!');
            }
            this.isLoading.set(false);
        }, 800);
    }
}
