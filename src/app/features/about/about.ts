
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About implements AfterViewInit, OnDestroy {

  private observer?: IntersectionObserver;

  private countersStarted = false;

  private animationFrames: number[] = [];


stats = [
  {
    value: 0,
    target: 20,
    suffix: '+',
    label: 'Digital services'
  },
  {
    value: 0,
    target: 99,
    suffix: '%',
    label: 'Commitment to quality'
  },
  {
    value: 0,
    target: 24,
    suffix: '/7',
    label: 'Technology mindset'
  },
  {
    value: 0,
    target: 15,
    suffix: '+',
    label: 'Innovation ideas'
  }
];

  constructor(
    private elementRef: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    this.initAnimations();
  }

  private initAnimations(): void {

    const host = this.elementRef.nativeElement as HTMLElement;

    this.observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) {
            return;
          }

          const element = entry.target as HTMLElement;

          element.classList.add('visible');

          if (element.classList.contains('stat-section')) {
            this.animateCounters();
          }

          this.observer?.unobserve(element);

        });

      },
      {
        threshold: 0.15
      }
    );

    host.querySelectorAll('.reveal, .stat-section').forEach(element => {
      this.observer?.observe(element);
    });
  }

  private animateCounters(): void {

    if (this.countersStarted) {
      return;
    }

    this.countersStarted = true;

    const duration = 2200;

    this.stats.forEach((stat, index) => {

      const startTime = performance.now();

      const update = (currentTime: number) => {

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        // Smooth counting movement
        const easedProgress =
          1 - Math.pow(1 - progress, 3);

        this.stats[index].value = Math.floor(
          stat.target * easedProgress
        );

        // Tell Angular to update the displayed numbers
        this.cdr.detectChanges();

        if (progress < 1) {

          const frameId = requestAnimationFrame(update);
          this.animationFrames.push(frameId);

        } else {

          this.stats[index].value = stat.target;
          this.cdr.detectChanges();

        }
      };

      const frameId = requestAnimationFrame(update);
      this.animationFrames.push(frameId);

    });
  }

  ngOnDestroy(): void {

    this.observer?.disconnect();

    this.animationFrames.forEach(frameId => {
      cancelAnimationFrame(frameId);
    });

    this.animationFrames = [];
  }

}
