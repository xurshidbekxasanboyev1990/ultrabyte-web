import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService, FaqItem } from '../../services/data.service';

@Component({
    selector: 'app-admin-faqs',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="faqs-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">FAQ Savollar</h1>
          <p class="page-desc">Tez-tez so'raladigan savollarni boshqarish</p>
        </div>
        <button class="btn btn--primary" (click)="openModal()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Yangi savol
        </button>
      </div>

      <!-- FAQs List -->
      <div class="faqs-list">
        @for (faq of faqs(); track faq.id; let i = $index) {
          <div class="faq-card">
            <div class="faq-card__number">{{ i + 1 }}</div>
            <div class="faq-card__content">
              <h3 class="faq-card__question">{{ faq.question }}</h3>
              <p class="faq-card__answer">{{ faq.answer }}</p>
            </div>
            <div class="faq-card__actions">
              <button class="icon-btn" (click)="editFaq(faq)" title="Tahrirlash">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
              </button>
              <button class="icon-btn icon-btn--danger" (click)="deleteFaq(faq.id)" title="O'chirish">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <p>Hozircha savollar yo'q</p>
            <button class="btn btn--primary" (click)="openModal()">Birinchi savolni qo'shing</button>
          </div>
        }
      </div>

      <!-- Modal -->
      @if (showModal()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal__header">
              <h2>{{ editingFaq() ? 'Savolni tahrirlash' : 'Yangi savol' }}</h2>
              <button class="modal__close" (click)="closeModal()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <form class="modal__body" (ngSubmit)="saveFaq()">
              <div class="form-group">
                <label>Savol</label>
                <input type="text" [(ngModel)]="form.question" name="question" placeholder="Savol matnini kiriting..." required>
              </div>
              <div class="form-group">
                <label>Javob</label>
                <textarea [(ngModel)]="form.answer" name="answer" rows="4" placeholder="Javob matnini kiriting..." required></textarea>
              </div>
              <div class="modal__footer">
                <button type="button" class="btn" (click)="closeModal()">Bekor qilish</button>
                <button type="submit" class="btn btn--primary">
                  {{ editingFaq() ? 'Saqlash' : "Qo'shish" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
    styleUrl: './faqs.scss'
})
export class AdminFaqs {
    private dataService = inject(DataService);

    faqs = this.dataService.faqs;
    showModal = signal(false);
    editingFaq = signal<FaqItem | null>(null);

    form = {
        question: '',
        answer: ''
    };

    openModal() {
        this.form = { question: '', answer: '' };
        this.editingFaq.set(null);
        this.showModal.set(true);
    }

    editFaq(faq: FaqItem) {
        this.form = {
            question: faq.question,
            answer: faq.answer
        };
        this.editingFaq.set(faq);
        this.showModal.set(true);
    }

    closeModal() {
        this.showModal.set(false);
        this.editingFaq.set(null);
    }

    saveFaq() {
        if (!this.form.question || !this.form.answer) return;

        const editing = this.editingFaq();
        if (editing) {
            this.dataService.updateFaq(editing.id, this.form);
        } else {
            this.dataService.addFaq(this.form);
        }
        this.closeModal();
    }

    deleteFaq(id: number) {
        if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
            this.dataService.deleteFaq(id);
        }
    }
}
