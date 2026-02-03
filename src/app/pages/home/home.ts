import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { pageAnimation } from '../../animations/animations';
import { About } from '../../components/about/about';
import { Faq } from '../../components/faq/faq';
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';
import { Quote } from '../../components/quote/quote';
import { Stats } from '../../components/stats/stats';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, Hero, Stats, About, Projects, Quote, Faq],
    templateUrl: './home.html',
    styleUrl: './home.scss',
    animations: [pageAnimation]
})
export class Home { }
