
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  number: string;
  icon: string;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-what-we-do',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './what-we-do.html',
  styleUrl: './what-we-do.scss'
})

export class WhatWeDo {

  showAllServices = false;

  services: Service[] = [

    {
      number: '01',
      icon: '⌘',
      title: 'Custom Software Development',
      description:
        'Tailored software solutions designed to solve complex business challenges and improve efficiency.',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=85'
    },

    {
      number: '02',
      icon: '◈',
      title: 'Web Development',
      description:
        'Modern, scalable and high-performance websites and web applications built for growth.',
      image:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=85'
    },

    {
      number: '03',
      icon: '✳',
      title: 'AI & Automation',
      description:
        'Intelligent automation and AI-powered solutions that transform business workflows.',
      image:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=85'
    },

    {
      number: '04',
      icon: '☁',
      title: 'Cloud & DevOps',
      description:
        'Reliable cloud infrastructure, seamless deployment and scalable digital environments.',
      image:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&q=85'
    },

    {
      number: '05',
      icon: '▦',
      title: 'Enterprise Solutions',
      description:
        'Integrated business platforms designed to simplify operations and improve productivity.',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=85'
    },

    {
      number: '06',
      icon: '✧',
      title: 'UI/UX & Product Design',
      description:
        'Intuitive interfaces and user-focused experiences that connect people with technology.',
      image:
        'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900&q=85'
    },

    {
      number: '07',
      icon: '⌘',
      title: 'Mobile App Development',
      description:
        'Powerful Android and iOS applications built for seamless mobile experiences.',
      image:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&q=85'
    },

    {
      number: '08',
      icon: '⌁',
      title: 'API Development & Integration',
      description:
        'Secure APIs and seamless integrations that connect applications and business systems.',
      image:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=85'
    },

    {
      number: '09',
      icon: '◉',
      title: 'Cybersecurity Solutions',
      description:
        'Protecting applications, systems and business data through modern security practices.',
      image:
        'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=900&q=85'
    },

    {
      number: '10',
      icon: '▤',
      title: 'Data Analytics & BI',
      description:
        'Transforming complex business data into meaningful insights and smarter decisions.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85'
    },

    {
      number: '11',
      icon: '◇',
      title: 'Digital Transformation',
      description:
        'Modernizing business processes and enabling smarter digital operations.',
      image:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=85'
    },

    {
      number: '12',
      icon: '⚙',
      title: 'IT Consulting & Support',
      description:
        'Expert technology guidance and reliable technical support for business continuity.',
      image:
        'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900&q=85'
    }

  ];


  get visibleServices(): Service[] {

    return this.showAllServices
      ? this.services
      : this.services.slice(0, 6);

  }


  toggleServices(): void {

    this.showAllServices = !this.showAllServices;

  }

}
