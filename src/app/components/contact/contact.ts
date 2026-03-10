import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  contactInfo = {
    phone: '+000 123 456 789',
    email: 'yourname@gmail.com',
    address: 'Your Street Address<br>Town/City, zip code'
  };
}