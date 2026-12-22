
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ClientMarquee } from '../client-marquee/client-marquee';
import { DifferentSectionComponent } from '../different-section/different-section';
import { Industries } from '../industries/industries';
import { WhyChooseUs } from '../why-choose-us/why-choose-us';
import { Testimonials } from '../testimonials/testimonials';
import { FinalCta } from '../final-cta/final-cta';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    RouterLink,
    ClientMarquee,
    DifferentSectionComponent,
    Industries,
    WhyChooseUs,
    Testimonials,
    FinalCta
  ],

  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

  // SERVICES
  services = [
    {
      number: '01',
      icon: '✳',
      title: 'Understand',
      description:
        'We understand your vision, business goals and challenges before defining the right technology direction.'
    },
    {
      number: '02',
      icon: '◈',
      title: 'Think Beyond Conventional',
      description:
        'We explore new possibilities, emerging technologies and smarter ways to solve complex problems.'
    },
    {
      number: '03',
      icon: '⌘',
      title: 'Build With Purpose',
      description:
        'We design and develop scalable, secure and reliable solutions with a focus on performance and usability.'
    },
    {
      number: '04',
      icon: '◎',
      title: 'Grow Without Limits',
      description:
        'We continuously improve, optimize and adapt solutions as your business and technology needs evolve.'
    }
  ];

  // SOLUTIONS
  solutions = [
    {
      title: 'Business Automation',
      description:
        'Reduce repetitive work and improve operational efficiency.',
      icon: '↗'
    },
    {
      title: 'Enterprise Solutions',
      description:
        'Build connected systems that support business growth.',
      icon: '◫'
    },
    {
      title: 'Data Intelligence',
      description:
        'Transform business data into meaningful insights.',
      icon: '⌁'
    }
  ];

  // INDUSTRIES
  industries = [
    'Healthcare',
    'Finance',
    'Manufacturing',
    'Education',
    'Retail',
    'Technology'
  ];

}
