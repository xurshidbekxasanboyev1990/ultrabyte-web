import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { slideInLeft, slideInRight } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, InViewDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  animations: [slideInLeft, slideInRight]
})
export class About {
  isVisible = false;

  socialLinks = [
    { name: 'Telegram', icon: 'images/telegram-2-10.png', url: 'https://t.me/behruz_portfolio' },
    { name: 'Instagram', icon: 'images/social-10.png', url: 'https://instagram.com' },
    { name: 'YouTube', icon: 'images/youtube-1-10.png', url: 'https://youtube.com' }
  ];

  onInView() {
    this.isVisible = true;
  }
}
