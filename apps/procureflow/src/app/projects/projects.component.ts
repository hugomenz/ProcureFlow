import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  /**
   * For the MVP we keep a static list of projects. In a real application
   * this would come from the JSON server API.
   */
  projects = [
    { id: 1, name: 'Machine X', description: 'Large custom machine', dueDate: '2026-04-01' },
    { id: 2, name: 'Machine Y', description: 'Compact assembly line', dueDate: '2026-06-15' },
  ];
}