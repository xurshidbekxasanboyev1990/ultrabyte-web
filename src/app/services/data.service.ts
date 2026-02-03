import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

export interface Project {
    id: number;
    name: string;
    image: string;
    category: string;
    description?: string;
    link?: string;
    createdAt: Date;
}

export interface FaqItem {
    id: number;
    question: string;
    answer: string;
    isOpen: boolean;
    createdAt: Date;
}

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    message: string;
    isRead: boolean;
    createdAt: Date;
}

export interface AdminStats {
    totalProjects: number;
    totalFaqs: number;
    totalMessages: number;
    unreadMessages: number;
}

@Injectable({
    providedIn: 'root'
})
export class DataService {
    private isBrowser: boolean;

    // Signals for reactive data
    projects = signal<Project[]>([]);
    faqs = signal<FaqItem[]>([]);
    messages = signal<ContactMessage[]>([]);

    private defaultProjects: Project[] = [
        { id: 1, name: 'EduMark', image: 'images/edimark.png', category: 'Education', createdAt: new Date() },
        { id: 2, name: 'IELTS', image: 'images/ielts_cdi_mock.png', category: 'Education', createdAt: new Date() },
        { id: 3, name: 'Young Adults', image: 'images/Young_adults.png', category: 'Community', createdAt: new Date() },
        { id: 4, name: 'AgronomAI', image: 'images/Agranom.png', category: 'AI', createdAt: new Date() },
        { id: 5, name: 'AFD', image: 'images/AFD.png', category: 'Business', createdAt: new Date() },
        { id: 6, name: 'EDU', image: 'images/EDU.png', category: 'Education', createdAt: new Date() },
        { id: 7, name: 'KUAF', image: 'images/KUAF.png', category: 'Finance', createdAt: new Date() },
        { id: 8, name: 'Kasana', image: 'images/kasana.png', category: 'E-commerce', createdAt: new Date() }
    ];

    private defaultFaqs: FaqItem[] = [
        {
            id: 1,
            question: "Salom men siz bilan qanday bog'lansam bo'ladi?",
            answer: "Pastdagi formadan yozing yoki ijtimoiy tarmoqlardan bog'laning.",
            isOpen: false,
            createdAt: new Date()
        },
        {
            id: 2,
            question: "Ishlayotgan loyihalariz nechta?",
            answer: "Ha, \"Loyihalarim\" bo'limidan kirib ko'rishingiz mumkin. Hozircha 30+ dan ortiq loyiha ustida ishlaganman.",
            isOpen: false,
            createdAt: new Date()
        },
        {
            id: 3,
            question: "UX/UI dizayn buyurtma qilsam bo'ladimi?",
            answer: "Albatta! Telegram orqali yoki sayt formasi orqali murojaat qiling.",
            isOpen: false,
            createdAt: new Date()
        },
        {
            id: 4,
            question: "Qancha vaqtda loyiha tayyor bo'ladi?",
            answer: "Bu loyihaning murakkabligiga bog'liq. Oddiy landing sahifa 3-5 kun.",
            isOpen: false,
            createdAt: new Date()
        }
    ];

    constructor(@Inject(PLATFORM_ID) platformId: Object) {
        this.isBrowser = isPlatformBrowser(platformId);
        this.loadData();
    }

    private loadData() {
        if (this.isBrowser) {
            const savedProjects = localStorage.getItem('portfolio_projects');
            const savedFaqs = localStorage.getItem('portfolio_faqs');
            const savedMessages = localStorage.getItem('portfolio_messages');

            this.projects.set(savedProjects ? JSON.parse(savedProjects) : this.defaultProjects);
            this.faqs.set(savedFaqs ? JSON.parse(savedFaqs) : this.defaultFaqs);
            this.messages.set(savedMessages ? JSON.parse(savedMessages) : []);
        } else {
            this.projects.set(this.defaultProjects);
            this.faqs.set(this.defaultFaqs);
            this.messages.set([]);
        }
    }

    private saveProjects() {
        if (this.isBrowser) {
            localStorage.setItem('portfolio_projects', JSON.stringify(this.projects()));
        }
    }

    private saveFaqs() {
        if (this.isBrowser) {
            localStorage.setItem('portfolio_faqs', JSON.stringify(this.faqs()));
        }
    }

    private saveMessages() {
        if (this.isBrowser) {
            localStorage.setItem('portfolio_messages', JSON.stringify(this.messages()));
        }
    }

    // Projects CRUD
    addProject(project: Omit<Project, 'id' | 'createdAt'>) {
        const newProject: Project = {
            ...project,
            id: Date.now(),
            createdAt: new Date()
        };
        this.projects.update(projects => [...projects, newProject]);
        this.saveProjects();
    }

    updateProject(id: number, updates: Partial<Project>) {
        this.projects.update(projects =>
            projects.map(p => p.id === id ? { ...p, ...updates } : p)
        );
        this.saveProjects();
    }

    deleteProject(id: number) {
        this.projects.update(projects => projects.filter(p => p.id !== id));
        this.saveProjects();
    }

    // FAQs CRUD
    addFaq(faq: Omit<FaqItem, 'id' | 'createdAt' | 'isOpen'>) {
        const newFaq: FaqItem = {
            ...faq,
            id: Date.now(),
            isOpen: false,
            createdAt: new Date()
        };
        this.faqs.update(faqs => [...faqs, newFaq]);
        this.saveFaqs();
    }

    updateFaq(id: number, updates: Partial<FaqItem>) {
        this.faqs.update(faqs =>
            faqs.map(f => f.id === id ? { ...f, ...updates } : f)
        );
        this.saveFaqs();
    }

    deleteFaq(id: number) {
        this.faqs.update(faqs => faqs.filter(f => f.id !== id));
        this.saveFaqs();
    }

    // Messages CRUD
    addMessage(message: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>) {
        const newMessage: ContactMessage = {
            ...message,
            id: Date.now(),
            isRead: false,
            createdAt: new Date()
        };
        this.messages.update(messages => [newMessage, ...messages]);
        this.saveMessages();
    }

    markAsRead(id: number) {
        this.messages.update(messages =>
            messages.map(m => m.id === id ? { ...m, isRead: true } : m)
        );
        this.saveMessages();
    }

    markAllAsRead() {
        this.messages.update(messages =>
            messages.map(m => ({ ...m, isRead: true }))
        );
        this.saveMessages();
    }

    deleteMessage(id: number) {
        this.messages.update(messages => messages.filter(m => m.id !== id));
        this.saveMessages();
    }

    // Stats
    getStats(): AdminStats {
        const msgs = this.messages();
        return {
            totalProjects: this.projects().length,
            totalFaqs: this.faqs().length,
            totalMessages: msgs.length,
            unreadMessages: msgs.filter(m => !m.isRead).length
        };
    }
}
