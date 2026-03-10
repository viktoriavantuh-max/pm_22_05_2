import { Component } from '@angular/core';

@Component({
  selector: 'app-hobbies',
  standalone: true,
  imports: [],
  templateUrl: './hobbies.html',
  styleUrls: ['./hobbies.scss']
})
export class HobbiesComponent {
  isHobbiesVisible = true;
  
  hobbies = [
    { name: 'Подорожі', icon: 'globus.png' },
    { name: 'Музика', icon: 'headphones.png' },
    { name: 'Письмо', icon: 'note.png' },
    { name: 'Ігри', icon: 'games.png' }
  ];

  toggleHobbies() {
    this.isHobbiesVisible = !this.isHobbiesVisible;
  }
}