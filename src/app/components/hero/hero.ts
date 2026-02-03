import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { fadeInUp, slideInLeft, slideInRight } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, InViewDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  animations: [slideInLeft, slideInRight, fadeInUp]
})
export class Hero {
  isVisible = false;

  onInView() {
    this.isVisible = true;
  }
}
