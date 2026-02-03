import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { staggerCards } from '../../animations/animations';
import { InViewDirective } from '../../directives/in-view.directive';
import { DataService, Project } from '../../services/data.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, InViewDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  animations: [staggerCards]
})
export class Projects {
  private dataService = inject(DataService);

  @Input() showAll = false;
  @Input() showTitle = true;

  isVisible = false;

  get projects() {
    return this.dataService.projects();
  }

  get displayedProjects(): Project[] {
    return this.showAll ? this.projects : this.projects.slice(0, 8);
  }

  onInView() {
    this.isVisible = true;
  }
}
