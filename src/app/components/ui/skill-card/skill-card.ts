import { Component, Input } from '@angular/core';
import { Tag } from '../tag/tag';

@Component({
  selector: 'app-skill-card',
  imports: [Tag],
  templateUrl: './skill-card.html',
  styleUrl: './skill-card.css',
})
export class SkillCard {
  @Input() icon: string = '';
  @Input() category: string = '';
  @Input() skills: string[] = [];
}
