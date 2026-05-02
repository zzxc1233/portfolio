import { Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export type ButtonVariant = 'primary' | 'outline' | 'ghost';
export type ButtonSize = 'md' | 'sm';

@Component({
  selector: 'app-button',
  imports: [NgTemplateOutlet],
  templateUrl: './button.html',
  styleUrl: './button.css',
  host: { class: 'btn-host' },
})
export class Button {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() href: string = '';
  @Input() target: string = '_self';
  @Input() disabled: boolean = false;

  get classes(): string {
    return `btn btn--${this.variant} btn--${this.size}`;
  }
}
