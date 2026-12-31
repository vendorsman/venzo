
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';

interface Stat {
  label: string;
  value: number;
  count: number;
  suffix: string;
  isStatic?: boolean;
}

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.scss'
})
export class WhyChooseUs implements AfterViewInit, OnDestroy {

  @ViewChild('statsSection')
  statsSection!: ElementRef<HTMLElement>;

  private observer?: IntersectionObserver;

  private animationFrame?: number;

  private animationStarted = false;

  private destroyed = false;

  constructor(
    private cdr: ChangeDetectorRef
  ) { }

  stats: Stat[] = [
    {
      label: 'Projects Delivered',
      value: 12,
      count: 0,
      suffix: '+'
    },
    {
      label: 'Happy Clients',
      value: 6,
      count: 0,
      suffix: '+'
    },
    {
      label: 'Industries Served',
      value: 3,
      count: 0,
      suffix: '+'
    },
    {
      label: 'Support Available',
      value: 24,
      count: 24,
      suffix: '/7',
      isStatic: true
    }
  ];

  ngAfterViewInit(): void {

    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: show final values if observer is unavailable
      this.stats.forEach(stat => {
        if (!stat.isStatic) {
          stat.count = stat.value;
        }
      });

      this.cdr.detectChanges();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (
            entry.isIntersecting &&
            !this.animationStarted
          ) {

            this.animationStarted = true;

            this.observer?.disconnect();

            this.startCounter();

          }

        });

      },
      {
        threshold: 0.2
      }
    );

    this.observer.observe(
      this.statsSection.nativeElement
    );
  }

  private startCounter(): void {

    const duration = 2200;

    const startTime = performance.now();

    const animate = (currentTime: number): void => {

      if (this.destroyed) return;

      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smooth ease-out animation
      const easedProgress =
        1 - Math.pow(1 - progress, 4);

      this.stats.forEach(stat => {

        // Keep 24/7 static
        if (stat.isStatic) {
          stat.count = stat.value;
          return;
        }

        // Animate remaining counters
        stat.count = Math.floor(
          stat.value * easedProgress
        );

      });

      this.cdr.detectChanges();

      if (progress < 1) {

        this.animationFrame =
          requestAnimationFrame(animate);

      } else {

        // Set exact final values
        this.stats.forEach(stat => {
          stat.count = stat.value;
        });

        this.cdr.detectChanges();

      }

    };

    this.animationFrame =
      requestAnimationFrame(animate);
  }

  ngOnDestroy(): void {

    this.destroyed = true;

    this.observer?.disconnect();

    if (this.animationFrame !== undefined) {
      cancelAnimationFrame(this.animationFrame);
    }

  }

}
