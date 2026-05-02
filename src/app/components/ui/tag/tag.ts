import { Component, Input } from '@angular/core';

export type TagVariant = 'skill' | 'feature' | 'stack';

@Component({
  selector: 'app-tag',
  imports: [],
  templateUrl: './tag.html',
  styleUrl: './tag.css',
})
export class Tag {
  @Input() variant: TagVariant = 'skill';

  get classes(): string {
    return `tag tag--${this.variant}`;
  }
}
