import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-solutions',
  styleUrl: './solutions.scss',
  templateUrl: './solutions.html',
})
export class Solutions {

  solutions = [
    {
      icon: '⚙️',
      title: 'Enterprise Software',
      description:
        'Powerful business applications designed to simplify operations and improve productivity.',
      link: '/solutions/enterprise-software'
    },
    {
      icon: '🤖',
      title: 'AI & Intelligent Automation',
      description:
        'Smart AI-powered solutions that automate workflows and enhance customer experiences.',
      link: '/solutions/ai-automation'
    },
    {
      icon: '💻',
      title: 'Web Application Development',
      description:
        'Scalable, secure, and modern web applications built around business requirements.',
      link: '/solutions/web-development'
    },
    {
      icon: '🏢',
      title: 'Business Management Systems',
      description:
        'Integrated management platforms for employees, operations, and organizational growth.',
      link: '/solutions/business-management'
    }
  ];

}

