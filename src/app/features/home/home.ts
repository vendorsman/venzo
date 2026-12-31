
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClientMarquee } from '../client-marquee/client-marquee';
import { WhyChooseUs } from '../why-choose-us/why-choose-us';
import { Testimonials } from '../testimonials/testimonials';
import { FinalCta } from '../final-cta/final-cta';
import { WhatWeDo } from '../what-we-do/what-we-do';
import { Careers } from '../careers/careers';
import { Solutions } from '../solutions/solutions';
import { HeroSection } from '../hero-section/hero-section';
import { HomeFaq } from '../home-faq/home-faq';
import { HomeAbout } from '../home-about/home-about';
import { HomeDifference } from '../home-difference/home-difference';
import { HomeIntelligence } from '../home-intelligence/home-intelligence';
import { BeachWave } from '../beach-wave/beach-wave';
import { HomeServices } from '../home-services/home-services';


@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    RouterLink,
    ClientMarquee,
    WhyChooseUs,
    Testimonials,
    FinalCta,
    WhatWeDo,
    Careers,
    Solutions,
    HeroSection,
    HomeFaq,
    HomeAbout,
    BeachWave,
    HomeDifference,
    HomeIntelligence,
    HomeServices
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
