
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-custom-software',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './custom-software.html',
  styleUrl: './custom-software.scss'
})
export class CustomSoftware {

  services = [
    {
      number: '01',
      icon: 'fa-solid fa-laptop-code',
      title: 'Business Software Development',
      description: 'Custom-built software designed around your business operations, workflows and long-term goals.'
    },
    {
      number: '02',
      icon: 'fa-solid fa-chart-line',
      title: 'Enterprise Applications',
      description: 'Powerful enterprise solutions that connect teams, manage complex processes and improve productivity.'
    },
    {
      number: '03',
      icon: 'fa-solid fa-database',
      title: 'Database Management Systems',
      description: 'Structured database solutions that help businesses securely manage, organize and access information.'
    },
    {
      number: '04',
      icon: 'fa-solid fa-gears',
      title: 'Workflow Automation',
      description: 'Automate repetitive business tasks, reduce manual effort and create more efficient workflows.'
    },
    {
      number: '05',
      icon: 'fa-solid fa-cloud',
      title: 'Cloud-Based Software',
      description: 'Scalable cloud applications that provide secure access to your business systems from anywhere.'
    },
    {
      number: '06',
      icon: 'fa-solid fa-arrows-rotate',
      title: 'Software Modernization',
      description: 'Upgrade existing applications with modern technologies, improved performance and better usability.'
    }
  ];

  industries = [
    {
      icon: 'fa-solid fa-industry',
      title: 'Manufacturing',
      description: 'Production tracking, inventory systems and operational management.'
    },
    {
      icon: 'fa-solid fa-cart-shopping',
      title: 'Retail & E-commerce',
      description: 'Order management, billing systems and customer platforms.'
    },
    {
      icon: 'fa-solid fa-truck-fast',
      title: 'Logistics',
      description: 'Fleet management, shipment tracking and delivery operations.'
    },
    {
      icon: 'fa-solid fa-building',
      title: 'Enterprise',
      description: 'Centralized business applications and internal management systems.'
    }
  ];

  technologies = [
    'Java',
    'Spring Boot',
    '.NET',
    'Angular',
    'React',
    'Node.js',
    'Python',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'Microsoft Azure'
  ];

  process = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We understand your business requirements, challenges and project objectives.'
    },
    {
      number: '02',
      title: 'Planning & Design',
      description: 'We define the architecture, features, user experience and development roadmap.'
    },
    {
      number: '03',
      title: 'Development',
      description: 'Our team builds your software using suitable technologies and development practices.'
    },
    {
      number: '04',
      title: 'Testing',
      description: 'We validate functionality, security, performance and application reliability.'
    },
    {
      number: '05',
      title: 'Deployment',
      description: 'We launch your application and provide ongoing support and improvements.'
    }
  ];

  faqs = [
    {
      question: 'What is custom software development?',
      answer: 'Custom software development is the process of designing and building applications specifically for your business requirements, workflows and objectives.'
    },
    {
      question: 'How is custom software different from ready-made software?',
      answer: 'Ready-made software provides general features for many businesses. Custom software is developed around your specific processes and can be adapted as your business grows.'
    },
    {
      question: 'How long does it take to develop custom software?',
      answer: 'The timeline depends on the project scope, features, integrations and technical complexity. We define a development timeline after understanding your requirements.'
    },
    {
      question: 'Can you upgrade our existing software?',
      answer: 'Yes. We can help modernize existing applications, improve performance, integrate new features and migrate systems to modern technologies.'
    },
    {
      question: 'Will the software be scalable?',
      answer: 'We design applications with maintainable architecture and scalability in mind, allowing your software to evolve with changing business requirements.'
    },
    {
      question: 'Do you provide maintenance and support?',
      answer: 'Yes. We can provide ongoing maintenance, technical support, updates and enhancements after deployment.'
    }
  ];

  openFaq: number | null = 0;

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? null : index;
  }
}
