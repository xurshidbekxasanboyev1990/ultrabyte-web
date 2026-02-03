import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { accordionAnimation, fadeInUp } from '../../animations/animations';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-faq',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './faq.html',
    styleUrl: './faq.scss',
    animations: [accordionAnimation, fadeInUp]
})
export class Faq {
    private dataService = inject(DataService);

    openIndex = signal<number>(0);

    get faqs() {
        return this.dataService.faqs();
    }

    isFaqOpen(index: number): boolean {
        return this.openIndex() === index;
    }

    toggleFaq(index: number) {
        this.openIndex.set(this.openIndex() === index ? -1 : index);
    }
}
