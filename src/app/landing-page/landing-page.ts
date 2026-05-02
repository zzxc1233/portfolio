import { Component } from '@angular/core';
import { Navbar } from '../components/navbar/navbar';
import { Button } from '../components/ui/button/button';
import { Tag } from '../components/ui/tag/tag';
import { SkillCard } from '../components/ui/skill-card/skill-card';
import { ProjectCard, ProjectLink } from '../components/ui/project-card/project-card';
import { ContactCard } from '../components/ui/contact-card/contact-card';
import { SectionHeader } from '../components/ui/section-header/section-header';

interface Skill {
  icon: string;
  category: string;
  skills: string[];
}

interface Project {
  number?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  features: string[];
  stack: string[];
  links: ProjectLink[];
  reverse?: boolean;
}

interface Contact {
  icon: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

@Component({
  selector: 'app-landing-page',
  imports: [Navbar, Button, Tag, SkillCard, ProjectCard, ContactCard, SectionHeader],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {
  readonly skillSections: Skill[] = [
    {
      icon: '🌐',
      category: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Angular', 'TailwindCSS'],
    },
    {
      icon: '⚙️',
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'RESTful API', 'NextAuth'],
    },
    {
      icon: '🗄️',
      category: 'Database',
      skills: ['PostgreSQL', 'MongoDB'],
    },
  ];

  readonly projects: Project[] = [
    {
      number: '01',
      title: 'Pet Sitter App',
      description:
        'A full-stack pet service platform for booking, payment, and user reviews with scheduling and transaction management.',
      imageSrc: '/project-petsitter-1.png',
      imageAlt: 'Pet Sitter App – booking and payment dashboard screenshot',
      features: ['Booking System', 'Payment System', 'Payment Flow', 'Review & Rating', 'Scheduling Logic', 'RESTful API'],
      stack: ['Vue.js', 'Spring Boot', 'Java', 'Supabase', 'Tailwind CSS', 'Stripe'],
      links: [
        { label: 'Live Demo', href: 'https://petsitter-client.vercel.app/', variant: 'primary' },
        { label: 'Frontend', href: 'https://github.com/bzforest/petsitter-client', variant: 'ghost' },
        { label: 'Backend', href: 'https://github.com/bzforest/petsitter-server', variant: 'ghost' },
      ],
    },
    {
      number: '02',
      title: 'Movie Ticket Booking Platform',
      description:
        'A full-stack cinema booking system simulating real-world ticketing workflows including reservation, cancellation, and refund processes.',
      imageSrc: '/project-movie-1.png',
      imageAlt: 'Movie Ticket Booking Platform – cinema seat selection screenshot',
      features: ['Payment System', 'Refund & Return Policy', 'Coupon System', 'Transaction Handling', 'RESTful API'],
      stack: ['React', 'JavaScript', 'Node.js', 'Express', 'Supabase', 'Tailwind CSS', 'Stripe'],
      links: [
        { label: 'Live Demo', href: 'https://mijor-client.vercel.app/', variant: 'primary' },
        { label: 'Frontend', href: 'https://github.com/bzforest/mijor-client', variant: 'ghost' },
        { label: 'Backend', href: 'https://github.com/bzforest/mijor-server', variant: 'ghost' }, 
      ],
      reverse: true,
    },
    {
      number: '03',
      title: 'Full-Stack Blog RESTful API',
      description:
        'A scalable backend system for blog management with authentication, role-based access control, and content handling.',
      imageSrc: '/project-blog-1.png',
      imageAlt: 'Full-Stack Blog RESTful API - blog dashboard and editor screenshot',
      features: ['JWT Authentication', 'RBAC', 'CRUD', 'Pagination & Search', 'File Upload'],
      stack: ['React', 'JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
      links: [
        { label: 'Live Demo', href: 'https://loot-log-project-blog.vercel.app/', variant: 'primary' },
        { label: 'Frontend', href: 'https://github.com/zzxc1233/loot-log-project-blog', variant: 'ghost' },
        { label: 'Backend', href: 'https://github.com/zzxc1233/demo-server-blog', variant: 'ghost' }, 
      ],
    },
  ];

  readonly contacts: Contact[] = [
    {
      icon: '✉️',
      label: 'Email',
      value: 'champdrm@gmail.com',
      href: 'mailto:champdrm@gmail.com',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '(+66) 96-453-6165',
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'Tanit Diyaem',
      href: 'https://www.linkedin.com/in/tanit-diyaem-289b323a5/',
      external: true,
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'zzxc1233',
      href: 'https://github.com/zzxc1233',
      external: true,
    },
  ];
}
