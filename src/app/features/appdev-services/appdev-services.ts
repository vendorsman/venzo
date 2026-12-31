import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-appdev-services',
  styleUrl: './appdev-services.scss',
  templateUrl: './appdev-services.html',
})
export class AppdevServices {

  services = [
    {
      number: '01',
      title: 'Android App Development',
      description: 'Build powerful Android applications with seamless performance, intuitive interfaces and scalable architecture.',
      icon: 'fa-brands fa-android'
    },
    {
      number: '02',
      title: 'iOS App Development',
      description: 'Create premium iOS applications designed to deliver smooth experiences across Apple devices.',
      icon: 'fa-brands fa-apple'
    },
    {
      number: '03',
      title: 'Cross-Platform Development',
      description: 'Develop applications for multiple platforms using a unified codebase while maintaining native-like experiences.',
      icon: 'fa-solid fa-mobile-screen'
    },
    {
      number: '04',
      title: 'Enterprise Mobile Applications',
      description: 'Build secure and scalable mobile solutions that streamline business operations and improve productivity.',
      icon: 'fa-solid fa-building'
    },
    {
      number: '05',
      title: 'UI/UX Design',
      description: 'Design intuitive mobile experiences with user-focused interfaces and seamless navigation.',
      icon: 'fa-solid fa-pen-ruler'
    },
    {
      number: '06',
      title: 'App Maintenance & Support',
      description: 'Keep applications secure, updated and optimized with continuous technical support.',
      icon: 'fa-solid fa-screwdriver-wrench'
    }
  ];

  technologies = [
    'Flutter',
    'React Native',
    'Kotlin',
    'Swift',
    'Dart',
    'Firebase',
    'REST APIs',
    'Node.js'
  ];

  process = [
    {
      number: '01',
      title: 'Discovery & Planning',
      description: 'Understand your business goals, target audience and application requirements.'
    },
    {
      number: '02',
      title: 'UI/UX Design',
      description: 'Create wireframes and user-friendly application interfaces.'
    },
    {
      number: '03',
      title: 'Development',
      description: 'Build the application with scalable architecture and reliable functionality.'
    },
    {
      number: '04',
      title: 'Testing',
      description: 'Validate performance, security, compatibility and usability.'
    },
    {
      number: '05',
      title: 'Launch & Support',
      description: 'Deploy your application and provide ongoing improvements and maintenance.'
    }
  ];

  faqs = [
    {
      question: 'How long does mobile app development take?',
      answer: 'The timeline depends on the application features, complexity and platform requirements. We define a delivery plan after understanding your project.'
    },
    {
      question: 'Can you develop applications for Android and iOS?',
      answer: 'Yes. We develop native and cross-platform applications for Android and iOS.'
    },
    {
      question: 'Do you provide app maintenance?',
      answer: 'Yes. We provide ongoing maintenance, updates, performance optimization and technical support.'
    },
    {
      question: 'Can you integrate APIs and third-party services?',
      answer: 'Yes. We integrate REST APIs, payment gateways, authentication services, cloud platforms and other business systems.'
    }
  ];

  openFaq: number | null = 0;

  toggleFaq(index: number): void {
    this.openFaq = this.openFaq === index ? null : index;
  }
}
