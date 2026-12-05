
import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, ProfileCard, Skills, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  fullName = 'Mercado, Justin Lee B.';
  location = 'Angeles City, Pampanga';
  email = 'mercadolee024@gmail.com';
  phone = '0927 632 3740';

  profile = 'I am an Information Technology student interested in web development and modern technologies. I enjoy learning new programming skills, exploring creative ideas, and building useful applications.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Web Development',
    'UI Design'
  ];

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Intermediate' },
    { tool: 'Git and GitHub', level: 'Beginner' },
    { tool: 'Node.js and npm', level: 'Beginner' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  message = 'Click any skill above to select it.';

  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
