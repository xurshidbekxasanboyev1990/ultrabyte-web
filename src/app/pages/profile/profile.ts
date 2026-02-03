import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fadeInUp, skillBarAnimation, staggerCards } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';

interface Skill {
  name: string;
  percentage: number;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, InViewDirective],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
  animations: [fadeInUp, staggerCards, skillBarAnimation]
})
export class Profile {
  isVisible = false;

  tags = ['UX/UI', 'Figma', 'Web', 'Mobile', 'AI'];

  interests = ['Minimal design', 'Landing', 'Branding', 'Frontend', 'Telegram bot', 'Trading'];

  skills: Skill[] = [
    { name: 'Figma', percentage: 90 },
    { name: 'UI Design', percentage: 85 },
    { name: 'UX', percentage: 70 },
    { name: 'HTML/CSS', percentage: 60 }
  ];

  stats = [
    { value: '30+', label: 'Loyihalar' },
    { value: '1.5+', label: 'Tajriba' },
    { value: '5+', label: "O'quvchilar" },
    { value: '25+', label: 'Mijozlar' }
  ];

  socialLinks = [
    { name: 'Telegram', url: 'https://t.me/behruz_portfolio' },
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'YouTube', url: 'https://youtube.com' }
  ];

  onInView() {
    this.isVisible = true;
  }
}
