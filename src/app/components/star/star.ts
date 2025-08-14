import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-star',
  imports: [],
  templateUrl: './star.html',
  styleUrl: './star.css',
})
export class Star {
  @Input() starTitle: string = '';
  @Input() customColor : string = '';
}
