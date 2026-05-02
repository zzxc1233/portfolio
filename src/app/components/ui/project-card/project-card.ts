import { Component, Input } from '@angular/core';
import { Tag } from '../tag/tag';
import { Button } from '../button/button';

export interface ProjectLink {
  label: string;
  href: string;
  variant?: 'primary' | 'ghost';
}

@Component({
  selector: 'app-project-card',
  imports: [Tag, Button],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  @Input() number: string = '';
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() imageSrc: string = '';
  @Input() imageAlt: string = '';
  @Input() features: string[] = [];
  @Input() stack: string[] = [];
  @Input() links: ProjectLink[] = [];
  @Input() reverse: boolean = false;
}
