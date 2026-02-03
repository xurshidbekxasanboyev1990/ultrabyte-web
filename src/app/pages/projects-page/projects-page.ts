import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pageAnimation } from '../../animations/animations';
import { Projects } from '../../components/projects/projects';

@Component({
    selector: 'app-projects-page',
    standalone: true,
    imports: [CommonModule, RouterLink, Projects],
    templateUrl: './projects-page.html',
    styleUrl: './projects-page.scss',
    animations: [pageAnimation]
})
export class ProjectsPage { }
