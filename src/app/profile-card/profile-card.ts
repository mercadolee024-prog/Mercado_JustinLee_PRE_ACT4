
import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  templateUrl: './profile-card.html',
  styleUrl: './profile-card.css'
})
export class ProfileCard {
  cardTitle = 'Personal Interests';

  description = 'Outside academics, I enjoy photography, swimming, and crochet. These activities allow me to explore my creativity, develop patience, and appreciate learning through different experiences.';
}
