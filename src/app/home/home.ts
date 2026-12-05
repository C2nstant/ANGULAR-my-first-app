import { Component } from '@angular/core';
import { Header } from '../header/header';
import { ProfileCard } from '../profile-card/profile-card';
import { Skills } from '../skills/skills';
import { Hobbies } from '../hobbies/hobbies';
import { Footer } from '../footer/footer';
import { Proficiency } from '../proficiency';

@Component({
  selector: 'app-home',
  imports: [Header, ProfileCard, Skills, Hobbies, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {
  fullName = 'Earl Jaissen M. Dizon';
  location = 'Bacolor, Pampanga';
  email = 'earljaissendizon@gmailcom';
  phone = '0916-321-7160';

  profile = 'I am a 3rd year student currently enrolled in Holy Angel Universitys School of Computing course. I am interested in web development and game design. I enjoy learning new technologies and building useful applications. ';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Node',
    'Linux Systems'
  ];

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' },
    { tool: 'Python', level: 'Beginner' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'Java', level: 'Intermediate' }
  ];

  message = 'Click any skill above to select it.';

  // Runs when the Skills component emits a skillSelected event.
  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
