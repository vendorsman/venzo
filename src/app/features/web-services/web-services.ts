
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-web-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './web-services.html',
  styleUrl: './web-services.scss'
})
export class WebServices {

  services = [
    {
      number: '01',
      icon: '⌘',
      title: 'Corporate Website Development',
      description: 'Professional business websites that establish credibility, communicate your brand and generate opportunities.'
    },
    {
      number: '02',
      icon: '◇',
      title: 'E-commerce Development',
      description: 'Powerful online stores with product management, secure checkout and seamless shopping experiences.'
    },
    {
      number: '03',
      icon: '▦',
      title: 'Custom Web Applications',
      description: 'Tailored web applications designed to simplify business operations and improve productivity.'
    },
    {
      number: '04',
      icon: '✧',
      title: 'Enterprise Web Solutions',
      description: 'Scalable digital platforms that support complex workflows and enterprise-level requirements.'
    },
    {
      number: '05',
      icon: '◎',
      title: 'UI/UX Design & Development',
      description: 'Intuitive interfaces and user-centered digital experiences that connect people with technology.'
    },
    {
      number: '06',
      icon: '↗',
      title: 'Website Maintenance',
      description: 'Continuous monitoring, security updates, performance optimization and technical improvements.'
    }
  ];

  technologies = [
    { name: 'Angular', category: 'Frontend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Next.js', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'Java', category: 'Backend' },
    { name: 'Spring Boot', category: 'Backend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'MySQL', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' }
  ];

  benefits = [
    {
      number: '01',
      title: 'Business-focused approach',
      description: 'Every solution begins with understanding your business objectives and customer needs.'
    },
    {
      number: '02',
      title: 'Modern technology',
      description: 'We use reliable frameworks and technologies to build future-ready digital platforms.'
    },
    {
      number: '03',
      title: 'Scalable architecture',
      description: 'Our applications are designed to adapt as your business requirements evolve.'
    },
    {
      number: '04',
      title: 'Long-term support',
      description: 'We help maintain, optimize and improve your digital products beyond launch.'
    }
  ];

  process = [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your business, project objectives, target audience and requirements.'
    },
    {
      number: '02',
      title: 'Plan & Design',
      description: 'Define the architecture, user experience and development strategy.'
    },
    {
      number: '03',
      title: 'Develop',
      description: 'Build responsive, secure and scalable digital experiences.'
    },
    {
      number: '04',
      title: 'Launch & Support',
      description: 'Test, deploy, monitor and continuously improve your solution.'
    }
  ];

  industries = [
    'Startups & Entrepreneurs',
    'Healthcare',
    'Education',
    'Manufacturing',
    'Retail & E-commerce',
    'Finance & Banking',
    'Logistics & Transportation',
    'Professional Services'
  ];

  faqs = [
    {
      question: 'What types of websites do you develop?',
      answer: 'We develop corporate websites, business websites, e-commerce platforms, custom web applications and enterprise digital solutions.'
    },
    {
      question: 'Will my website work on mobile devices?',
      answer: 'Yes. We follow responsive design principles to ensure your website works across desktops, tablets and smartphones.'
    },
    {
      question: 'Can you develop a website from scratch?',
      answer: 'Yes. We handle the complete process, including planning, UI/UX design, frontend development, backend development, database integration and deployment.'
    },
    {
      question: 'Can you integrate APIs and databases?',
      answer: 'Yes. We integrate REST APIs, databases, authentication systems, payment gateways and third-party services according to project requirements.'
    },
    {
      question: 'Do you provide website maintenance?',
      answer: 'Yes. We can provide ongoing maintenance, technical support, security improvements and performance optimization.'
    },
    {
      question: 'How much does website development cost?',
      answer: 'The cost depends on project complexity, features, integrations and development requirements. Contact our team for a project-specific estimate.'
    }
  ];

  openFaq: number | null = 0;

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? null : index;
  }
}
