
import {Component,AfterViewInit,OnDestroy,ElementRef,} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClientMarquee } from '../client-marquee/client-marquee';
import { DifferentSectionComponent } from '../different-section/different-section';
import { Industries } from '../industries/industries';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink,ClientMarquee,DifferentSectionComponent,Industries],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  // =====================================
  // SCROLL REVEAL ANIMATION
  // =====================================

  ngAfterViewInit(): void {

    // Check browser support
    if (typeof IntersectionObserver === 'undefined') {
      this.elementRef.nativeElement
        .querySelectorAll('.reveal')
        .forEach(element => element.classList.add('is-visible'));

      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add('is-visible');

            // Stop observing after animation
            this.observer?.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    // Observe only elements inside home component
    const revealElements =
      this.elementRef.nativeElement.querySelectorAll('.reveal');

    revealElements.forEach(element => {
      this.observer?.observe(element);
    });

  }

  // =====================================
  // CLEANUP
  // =====================================

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  // =====================================
  // SERVICES
  // =====================================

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

  // =====================================
  // SOLUTIONS
  // =====================================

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

  // =====================================
  // INDUSTRIES
  // =====================================

  industries = [
    'Healthcare',
    'Finance',
    'Manufacturing',
    'Education',
    'Retail',
    'Technology'
  ];

  // =====================================
  // COMPANY STATISTICS
  // =====================================

  stats = [
    {
      value: '50+',
      label: 'Projects Delivered'
    },
    {
      value: '25+',
      label: 'Happy Clients'
    },
    {
      value: '10+',
      label: 'Technology Experts'
    },
    {
      value: '98%',
      label: 'Client Satisfaction'
    }
  ];

  // =====================================
  // TESTIMONIALS
  // =====================================

  testimonials = [
    {
      quote:
        'NOVA helped us simplify our business operations through innovative technology solutions.',
      name: 'Alex Morgan',
      role: 'Business Director'
    },
    {
      quote:
        'Their team understood our requirements and delivered a solution that improved our workflow.',
      name: 'Sarah Williams',
      role: 'Operations Manager'
    },
    {
      quote:
        'A professional technology partner with a clear focus on quality and business outcomes.',
      name: 'David Anderson',
      role: 'Founder'
    }
  ];

}
