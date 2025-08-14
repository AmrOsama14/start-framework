import { Component } from '@angular/core';
import { Star } from '../star/star';

@Component({
  selector: 'app-portfolio',
  imports: [Star],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  portfolioTitle: string = 'portfolio component';
  portfolioColor: string = 'var(--main-clr)';

  PortfolioImages: string[] = [
    './images/port1.png',
    './images/port2.png',
    './images/port3.png',
    './images/port1.png',
    './images/port2.png',
    './images/port3.png',
  ];

  flag: boolean = true;
  modalImg: string = '';

  closeModal(el: EventTarget|null , img: HTMLImageElement):void {
    if (el !== img) {
      this.flag = true
    }
  }
}
