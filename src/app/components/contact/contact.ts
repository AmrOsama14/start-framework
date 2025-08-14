import { Component } from '@angular/core';
import { Star } from "../star/star";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [Star, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactTitle: string = 'conatct section'
  contactColor: string = 'var(--main-clr)'

  userName: string = ''
  userAge!: number ;
  userEmail: string = ''
  userPassword: string = ''
}
