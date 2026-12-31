import {
  Component,
  AfterViewInit,
  OnDestroy,
  HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface DashboardStat {
  title: string;
  value: string;
  change: string;
  icon: string;
  iconClass: string;
}

interface Activity {
  title: string;
  description: string;
  time: string;
  icon: string;
  iconClass: string;
}

interface WorkflowItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface RoomBlock {
  name: string;
  rooms: string;
  occupied: number;
  color: string;
}

interface TourStep {
  number: string;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-hostel-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hostel-management.html',
  styleUrl: './hostel-management.scss'
})
export class HostelManagement implements AfterViewInit, OnDestroy {

  mobileMenuOpen = false;
  tourOpen = false;
  activeTourStep = 0;

  private observer?: IntersectionObserver;

  dashboardStats: DashboardStat[] = [
    {
      title: 'Total residents',
      value: '248',
      change: '+12 this month',
      icon: 'fa-solid fa-users',
      iconClass: 'orange'
    },
    {
      title: 'Available beds',
      value: '32',
      change: 'Across all blocks',
      icon: 'fa-solid fa-bed',
      iconClass: 'blue'
    },
    {
      title: 'Fee collection',
      value: '₹8.4L',
      change: 'Monthly overview',
      icon: 'fa-solid fa-wallet',
      iconClass: 'green'
    },
    {
      title: 'Attendance',
      value: '96.8%',
      change: 'Today\'s summary',
      icon: 'fa-solid fa-calendar-check',
      iconClass: 'yellow'
    }
  ];

  activities: Activity[] = [
    {
      title: 'New resident',
      description: 'Arun Kumar registered',
      time: '10 min ago',
      icon: 'fa-solid fa-user-plus',
      iconClass: 'activity-orange'
    },
    {
      title: 'Fee received',
      description: 'Payment of ₹8,000',
      time: '25 min ago',
      icon: 'fa-solid fa-indian-rupee-sign',
      iconClass: 'activity-green'
    },
    {
      title: 'Room allocated',
      description: 'Block A · Room 204',
      time: '1 hour ago',
      icon: 'fa-solid fa-bed',
      iconClass: 'activity-blue'
    }
  ];

  workflow: WorkflowItem[] = [
    {
      number: '01',
      title: 'Register residents',
      description: 'Maintain resident profiles, contact details and important records.',
      icon: 'fa-solid fa-user-plus'
    },
    {
      number: '02',
      title: 'Manage rooms',
      description: 'Organise blocks, rooms, available beds and allocations.',
      icon: 'fa-solid fa-building'
    },
    {
      number: '03',
      title: 'Track payments',
      description: 'Record fee payments and monitor pending amounts.',
      icon: 'fa-solid fa-wallet'
    },
    {
      number: '04',
      title: 'View reports',
      description: 'Understand attendance and hostel activity at a glance.',
      icon: 'fa-solid fa-chart-line'
    }
  ];

  features: Feature[] = [
    {
      title: 'Resident management',
      description: 'Keep resident profiles, documents and guardian information organised.',
      icon: 'fa-solid fa-users'
    },
    {
      title: 'Room allocation',
      description: 'Manage hostel blocks, room availability and resident allocations.',
      icon: 'fa-solid fa-bed'
    },
    {
      title: 'Fee management',
      description: 'Track collections, pending dues and payment history.',
      icon: 'fa-solid fa-wallet'
    },
    {
      title: 'Attendance tracking',
      description: 'Maintain daily attendance records and resident summaries.',
      icon: 'fa-solid fa-calendar-check'
    },
    {
      title: 'Visitor records',
      description: 'Keep visitor information and entry records organised.',
      icon: 'fa-solid fa-address-card'
    },
    {
      title: 'Complaints management',
      description: 'Record resident concerns and follow up on resolutions.',
      icon: 'fa-solid fa-clipboard-list'
    },
    {
      title: 'Leave management',
      description: 'Maintain leave requests, approvals and resident movement records.',
      icon: 'fa-solid fa-calendar-days'
    },
    {
      title: 'Reports and insights',
      description: 'Get a clearer overview of hostel operations and activities.',
      icon: 'fa-solid fa-chart-pie'
    }
  ];

  roomBlocks: RoomBlock[] = [
    {
      name: 'Block A',
      rooms: '24 rooms · 96 beds',
      occupied: 82,
      color: 'block-orange'
    },
    {
      name: 'Block B',
      rooms: '20 rooms · 80 beds',
      occupied: 68,
      color: 'block-blue'
    },
    {
      name: 'Block C',
      rooms: '18 rooms · 72 beds',
      occupied: 91,
      color: 'block-green'
    }
  ];

  tourSteps: TourStep[] = [
    {
      number: '01',
      title: 'Manage residents with ease.',
      description:
        'Create resident profiles, maintain personal information, organise documents and keep guardian details accessible from one place.',
      icon: 'fa-solid fa-users'
    },
    {
      number: '02',
      title: 'Keep every room organised.',
      description:
        'View hostel blocks, monitor room availability and manage resident allocations with a clear room overview.',
      icon: 'fa-solid fa-building'
    },
    {
      number: '03',
      title: 'Stay on top of payments.',
      description:
        'Track fee collections, pending payments, payment history and due dates through a structured financial overview.',
      icon: 'fa-solid fa-wallet'
    },
    {
      number: '04',
      title: 'Understand daily operations.',
      description:
        'Review attendance, resident activity and important hostel updates through one connected dashboard.',
      icon: 'fa-solid fa-chart-line'
    }
  ];
 

  private revealObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add('is-visible');
          } else {
            element.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    document.querySelectorAll('[data-reveal]').forEach((element) => {
      this.revealObserver?.observe(element);
    });
  }

 

  get currentTourStep(): TourStep {
    return this.tourSteps[this.activeTourStep];
  }


  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  openTour(): void {
    this.mobileMenuOpen = false;
    this.activeTourStep = 0;
    this.tourOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeTour(): void {
    this.tourOpen = false;
    document.body.style.overflow = '';
  }

  nextTourStep(): void {
    if (this.activeTourStep < this.tourSteps.length - 1) {
      this.activeTourStep++;
    } else {
      this.closeTour();
    }
  }

  previousTourStep(): void {
    if (this.activeTourStep > 0) {
      this.activeTourStep--;
    }
  }

  goToTourStep(index: number): void {
    if (index >= 0 && index < this.tourSteps.length) {
      this.activeTourStep = index;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.tourOpen) {
      this.closeTour();
    }

    this.mobileMenuOpen = false;
  }

  private setupScrollAnimations(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const elements = document.querySelectorAll<HTMLElement>(
      '.section-heading, .overview-card, .workflow-item, .feature-card, ' +
      '.showcase-content, .showcase-visual, .attendance-content, ' +
      '.attendance-visual, .why-card, .demo-video-wrapper, .hero-content, .hero-visual'
    );

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');

      if (
        element.classList.contains('overview-card') ||
        element.classList.contains('workflow-item') ||
        element.classList.contains('feature-card') ||
        element.classList.contains('why-card')
      ) {
        element.style.setProperty('--reveal-delay', `${(index % 4) * 100}ms`);
      }
    });

    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    elements.forEach(element => this.observer?.observe(element));
  }
}