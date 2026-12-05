
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  showProjects = true;

  projects = [
    {
      name: 'Personal CV Website',
      technologies: 'Angular, TypeScript, HTML, CSS'
    },
    {
      name: 'Student Grades Application',
      technologies: 'Dart'
    },
    {
      name: 'Campus Bike Hire Program',
      technologies: 'Dart'
    }
  ];

  proficiency = 'Beginner';
}
