import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { fadeInUp } from '../../animations/animations';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  animations: [fadeInUp]
})
export class Footer {
  private dataService = inject(DataService);

  contactForm = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    if (!this.contactForm.name || !this.contactForm.email || !this.contactForm.message) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    this.dataService.addMessage({
      name: this.contactForm.name,
      email: this.contactForm.email,
      message: this.contactForm.message
    });

    alert('Xabaringiz yuborildi! Tez orada aloqaga chiqamiz.');
    this.contactForm = { name: '', email: '', message: '' };
  }
}
