
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  studentName = 'Justin Lee Mercado';
  course = 'BS Information Technology';
  skillName = 'Angular';
  skillLevel = 50;

  typedName = '';
  message = '';

  increaseLevel() {
    if (this.skillLevel < 100) {
      this.skillLevel += 10;
    }
  }

  decreaseLevel() {
    if (this.skillLevel > 0) {
      this.skillLevel -= 10;
    }
  }
}
