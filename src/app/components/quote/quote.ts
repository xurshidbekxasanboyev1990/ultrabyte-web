import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { fadeInUp } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';

@Component({
    selector: 'app-quote',
    standalone: true,
    imports: [CommonModule, InViewDirective],
    templateUrl: './quote.html',
    styleUrl: './quote.scss',
    animations: [fadeInUp]
})
export class Quote {
    isVisible = false;

    onInView() {
        this.isVisible = true;
    }
}
