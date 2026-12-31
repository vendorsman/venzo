
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  HostListener
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-management',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-management.html',
  styleUrl: './employee-management.scss'
})
export class EmployeeManagement implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;
  private hideTimer?: ReturnType<typeof setTimeout>;

  private lastScrollPosition = 0;
  private navbar?: HTMLElement;

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {

    this.navbar = this.elementRef.nativeElement.querySelector('#employeeNav');

    // Show navbar when page opens
    this.showNavbar();

    // Scroll reveal animations
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    this.elementRef.nativeElement
      .querySelectorAll('.reveal, .slide-left, .slide-right')
      .forEach((element: Element) => {
        this.observer?.observe(element);
      });

    this.lastScrollPosition = window.scrollY;
  }

  // Show navbar
  private showNavbar(): void {

    if (!this.navbar) return;

    this.navbar.classList.add('nav-visible');

    this.resetHideTimer();
  }

  // Hide navbar
  private hideNavbar(): void {

    if (!this.navbar) return;

    this.navbar.classList.remove('nav-visible');

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
    }
  }

  // Automatically hide after 4 seconds
  private resetHideTimer(): void {

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
    }

    this.hideTimer = setTimeout(() => {
      this.hideNavbar();
    }, 4000);
  }

  // Mouse movement near the top reveals navbar
  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {

    if (event.clientY <= 90) {
      this.showNavbar();
    }
  }

  // Scrolling up shows navbar, scrolling down hides it
  @HostListener('window:scroll')
  onWindowScroll(): void {

    const currentPosition = window.scrollY;

    if (currentPosition < this.lastScrollPosition - 5) {
      this.showNavbar();
    }
    else if (currentPosition > this.lastScrollPosition + 5) {
      this.hideNavbar();
    }

    this.lastScrollPosition = currentPosition;
  }

  // Touch near the top reveals navbar on mobile
  @HostListener('document:touchstart', ['$event'])
  onTouchStart(event: TouchEvent): void {

    const touch = event.touches[0];

    if (touch && touch.clientY <= 110) {
      this.showNavbar();
    }
  }

  ngOnDestroy(): void {

    this.observer?.disconnect();

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
    }
  }
}
