import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService, Project } from '../../services/data.service';

@Component({
    selector: 'app-admin-projects',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="projects-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">Loyihalar</h1>
          <p class="page-desc">Loyihalarni boshqarish</p>
        </div>
        <button class="btn btn--primary" (click)="openModal()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Yangi loyiha
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid">
        @for (project of projects(); track project.id) {
          <div class="project-card">
            <div class="project-card__image">
              <img [src]="project.image" [alt]="project.name">
              <span class="project-card__category">{{ project.category }}</span>
            </div>
            <div class="project-card__content">
              <h3 class="project-card__name">{{ project.name }}</h3>
              <div class="project-card__actions">
                <button class="icon-btn" (click)="editProject(project)" title="Tahrirlash">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                </button>
                <button class="icon-btn icon-btn--danger" (click)="deleteProject(project.id)" title="O'chirish">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        } @empty {
          <div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
            </svg>
            <p>Hozircha loyihalar yo'q</p>
            <button class="btn btn--primary" (click)="openModal()">Birinchi loyihani qo'shing</button>
          </div>
        }
      </div>

      <!-- Modal -->
      @if (showModal()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal" (click)="$event.stopPropagation()">
            <div class="modal__header">
              <h2>{{ editingProject() ? 'Loyihani tahrirlash' : 'Yangi loyiha' }}</h2>
              <button class="modal__close" (click)="closeModal()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <form class="modal__body" (ngSubmit)="saveProject()">
              <div class="form-group">
                <label>Loyiha nomi</label>
                <input type="text" [(ngModel)]="form.name" name="name" placeholder="Masalan: EduMark" required>
              </div>
              <div class="form-group">
                <label>Kategoriya</label>
                <select [(ngModel)]="form.category" name="category" required>
                  <option value="">Tanlang...</option>
                  <option value="Education">Education</option>
                  <option value="Business">Business</option>
                  <option value="E-commerce">E-commerce</option>
                  <option value="AI">AI</option>
                  <option value="Finance">Finance</option>
                  <option value="Community">Community</option>
                  <option value="Other">Boshqa</option>
                </select>
              </div>
              
              <!-- Image Upload Section -->
              <div class="form-group">
                <label>Rasm</label>
                <div class="image-upload">
                  @if (imagePreview()) {
                    <div class="image-preview">
                      <img [src]="imagePreview()" alt="Preview">
                      <button type="button" class="remove-image" (click)="removeImage()">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <line x1="18" y1="6" x2="6" y2="18"></line>
                          <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                      </button>
                    </div>
                  } @else {
                    <div class="upload-area" (click)="fileInput.click()" 
                         (dragover)="onDragOver($event)" 
                         (dragleave)="onDragLeave($event)"
                         (drop)="onDrop($event)"
                         [class.dragover]="isDragOver()">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                      </svg>
                      <p>Rasmni bu yerga tashlang yoki</p>
                      <span class="upload-btn">Faylni tanlang</span>
                      <small>PNG, JPG, WEBP (max 2MB)</small>
                    </div>
                  }
                  <input #fileInput type="file" accept="image/*" (change)="onFileSelected($event)" hidden>
                </div>
              </div>

              <div class="form-group">
                <label>Tavsif (ixtiyoriy)</label>
                <textarea [(ngModel)]="form.description" name="description" rows="3" placeholder="Loyiha haqida qisqacha..."></textarea>
              </div>
              <div class="modal__footer">
                <button type="button" class="btn" (click)="closeModal()">Bekor qilish</button>
                <button type="submit" class="btn btn--primary" [disabled]="isUploading()">
                  @if (isUploading()) {
                    <span class="spinner"></span> Yuklanmoqda...
                  } @else {
                    {{ editingProject() ? 'Saqlash' : "Qo'shish" }}
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      }
    </div>
  `,
    styleUrl: './projects.scss'
})
export class AdminProjects {
    private dataService = inject(DataService);

    projects = this.dataService.projects;
    showModal = signal(false);
    editingProject = signal<Project | null>(null);
    imagePreview = signal<string>('');
    isDragOver = signal(false);
    isUploading = signal(false);

    form = {
        name: '',
        category: '',
        image: '',
        description: ''
    };

    openModal() {
        this.form = { name: '', category: '', image: '', description: '' };
        this.imagePreview.set('');
        this.editingProject.set(null);
        this.showModal.set(true);
    }

    editProject(project: Project) {
        this.form = {
            name: project.name,
            category: project.category,
            image: project.image,
            description: project.description || ''
        };
        this.imagePreview.set(project.image);
        this.editingProject.set(project);
        this.showModal.set(true);
    }

    closeModal() {
        this.showModal.set(false);
        this.editingProject.set(null);
        this.imagePreview.set('');
    }

    // File handling
    onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files[0]) {
            this.processFile(input.files[0]);
        }
    }

    onDragOver(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragOver.set(true);
    }

    onDragLeave(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragOver.set(false);
    }

    onDrop(event: DragEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.isDragOver.set(false);

        if (event.dataTransfer?.files && event.dataTransfer.files[0]) {
            this.processFile(event.dataTransfer.files[0]);
        }
    }

    processFile(file: File) {
        // Check file type
        if (!file.type.startsWith('image/')) {
            alert('Faqat rasm fayllarini yuklash mumkin!');
            return;
        }

        // Check file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('Fayl hajmi 2MB dan oshmasligi kerak!');
            return;
        }

        this.isUploading.set(true);

        const reader = new FileReader();
        reader.onload = (e) => {
            const base64 = e.target?.result as string;
            this.imagePreview.set(base64);
            this.form.image = base64;
            this.isUploading.set(false);
        };
        reader.onerror = () => {
            alert('Rasmni yuklashda xatolik!');
            this.isUploading.set(false);
        };
        reader.readAsDataURL(file);
    }

    removeImage() {
        this.imagePreview.set('');
        this.form.image = '';
    }

    saveProject() {
        if (!this.form.name || !this.form.category || !this.form.image) {
            alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
            return;
        }

        const editing = this.editingProject();
        if (editing) {
            this.dataService.updateProject(editing.id, this.form);
        } else {
            this.dataService.addProject(this.form);
        }
        this.closeModal();
    }

    deleteProject(id: number) {
        if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
            this.dataService.deleteProject(id);
        }
    }
}
