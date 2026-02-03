import { CommonModule } from '@angular/common';
import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService, ContactMessage } from '../../services/data.service';

@Component({
    selector: 'app-admin-messages',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="messages-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">Xabarlar</h1>
          <p class="page-desc">Foydalanuvchilardan kelgan xabarlar</p>
        </div>
        @if (messages().length > 0) {
          <div class="header-actions">
            <button class="btn" (click)="markAllAsRead()">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="9 11 12 14 22 4"></polyline>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
              Barchasini o'qilgan deb belgilash
            </button>
          </div>
        }
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-pill">
          <span class="stat-pill__value">{{ messages().length }}</span>
          <span class="stat-pill__label">Jami</span>
        </div>
        <div class="stat-pill stat-pill--unread">
          <span class="stat-pill__value">{{ unreadCount() }}</span>
          <span class="stat-pill__label">O'qilmagan</span>
        </div>
      </div>

      <!-- Messages List -->
      <div class="messages-list">
        @for (msg of messages(); track msg.id) {
          <div class="message-card" [class.unread]="!msg.isRead" (click)="markAsRead(msg.id)">
            <div class="message-card__avatar">
              {{ msg.name.charAt(0).toUpperCase() }}
            </div>
            <div class="message-card__content">
              <div class="message-card__header">
                <div class="message-card__info">
                  <span class="message-card__name">{{ msg.name }}</span>
                  <span class="message-card__email">{{ msg.email }}</span>
                </div>
                <div class="message-card__meta">
                  @if (!msg.isRead) {
                    <span class="message-card__badge">Yangi</span>
                  }
                  <span class="message-card__date">{{ formatDate(msg.createdAt) }}</span>
                </div>
              </div>
              <p class="message-card__text">{{ msg.message }}</p>
              <div class="message-card__actions">
                <button class="action-link" (click)="openReplyModal(msg, $event)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  Javob yozish
                </button>
                <button class="action-link action-link--danger" (click)="deleteMessage(msg.id, $event)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  O'chirish
                </button>
              </div>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <p>Hozircha xabarlar yo'q</p>
            <span class="muted">Foydalanuvchilar xabar yuborganida bu yerda ko'rinadi</span>
          </div>
        }
      </div>

      <!-- Reply Modal -->
      @if (showReplyModal()) {
        <div class="modal-overlay" (click)="closeReplyModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal__header">
              <h2>Javob yozish</h2>
              <button class="modal__close" (click)="closeReplyModal()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div class="modal__body">
              <!-- Original Message -->
              @if (selectedMessage()) {
                <div class="original-message">
                  <div class="original-message__header">
                    <span class="original-message__label">Asl xabar:</span>
                    <span class="original-message__from">{{ selectedMessage()!.name }} &lt;{{ selectedMessage()!.email }}&gt;</span>
                  </div>
                  <p class="original-message__text">{{ selectedMessage()!.message }}</p>
                </div>
              }
              
              <!-- Reply Form -->
              <form (ngSubmit)="sendReply()">
                <div class="form-group">
                  <label>Kimga</label>
                  <input type="text" [value]="selectedMessage()?.email" disabled>
                </div>
                <div class="form-group">
                  <label>Mavzu</label>
                  <input type="text" [(ngModel)]="replyForm.subject" name="subject" 
                         [placeholder]="'Re: Saytingizdan xabar'">
                </div>
                <div class="form-group">
                  <label>Xabar</label>
                  <textarea [(ngModel)]="replyForm.message" name="message" rows="5" 
                            placeholder="Javob xabaringizni yozing..." required></textarea>
                </div>
                <div class="modal__footer">
                  <button type="button" class="btn" (click)="closeReplyModal()">Bekor qilish</button>
                  <button type="submit" class="btn btn--primary" [disabled]="isSending()">
                    @if (isSending()) {
                      <span class="spinner"></span> Yuborilmoqda...
                    } @else {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                      </svg>
                      Yuborish
                    }
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      }

      <!-- Success Toast -->
      @if (showSuccessToast()) {
        <div class="toast toast--success">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Xabar muvaffaqiyatli yuborildi!
        </div>
      }
    </div>
  `,
    styleUrl: './messages.scss'
})
export class AdminMessages {
    private dataService = inject(DataService);

    messages = this.dataService.messages;
    showReplyModal = signal(false);
    selectedMessage = signal<ContactMessage | null>(null);
    isSending = signal(false);
    showSuccessToast = signal(false);

    replyForm = {
        subject: '',
        message: ''
    };

    unreadCount = computed(() => this.messages().filter(m => !m.isRead).length);

    markAsRead(id: number) {
        this.dataService.markAsRead(id);
    }

    markAllAsRead() {
        this.dataService.markAllAsRead();
    }

    deleteMessage(id: number, event: Event) {
        event.stopPropagation();
        if (confirm("Xabarni o'chirmoqchimisiz?")) {
            this.dataService.deleteMessage(id);
        }
    }

    openReplyModal(msg: ContactMessage, event: Event) {
        event.stopPropagation();
        this.selectedMessage.set(msg);
        this.replyForm = {
            subject: 'Re: Saytingizdan xabar',
            message: ''
        };
        this.showReplyModal.set(true);
        this.markAsRead(msg.id);
    }

    closeReplyModal() {
        this.showReplyModal.set(false);
        this.selectedMessage.set(null);
        this.replyForm = { subject: '', message: '' };
    }

    sendReply() {
        if (!this.replyForm.message.trim()) {
            alert('Iltimos, xabar matnini kiriting!');
            return;
        }

        this.isSending.set(true);

        // Simulate sending (since there's no backend)
        setTimeout(() => {
            this.isSending.set(false);
            this.closeReplyModal();

            // Show success toast
            this.showSuccessToast.set(true);
            setTimeout(() => this.showSuccessToast.set(false), 3000);
        }, 1500);
    }

    formatDate(date: Date | string): string {
        const d = new Date(date);
        const now = new Date();
        const diff = now.getTime() - d.getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            return 'Bugun';
        } else if (days === 1) {
            return 'Kecha';
        } else if (days < 7) {
            return `${days} kun oldin`;
        } else {
            return d.toLocaleDateString('uz-UZ');
        }
    }
}
