import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-contact-card',
  imports: [],
  templateUrl: './contact-card.html',
  styleUrl: './contact-card.css',
})
export class ContactCard {
  @Input() icon: string = '';
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() href: string = '';
  @Input() external: boolean = false;
}
