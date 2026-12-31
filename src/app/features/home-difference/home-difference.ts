import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  imports: [],
  selector: 'app-home-difference',
  styleUrl: './home-difference.scss',
  templateUrl: './home-difference.html',
})
export class HomeDifference
  implements AfterViewInit, OnDestroy {

  @ViewChild('differenceSection')
  differenceSection!: ElementRef<HTMLElement>;

  @ViewChild('leftCopy')
  leftCopy!: ElementRef<HTMLElement>;

  @ViewChild('rightCopy')
  rightCopy!: ElementRef<HTMLElement>;

  @ViewChild('usWord')
  usWord!: ElementRef<HTMLElement>;

  private context?: gsap.Context;

  ngAfterViewInit(): void {

    const section = this.differenceSection.nativeElement;

    const left = this.leftCopy.nativeElement;

    const right = this.rightCopy.nativeElement;

    const us = this.usWord.nativeElement;

    const label = section.querySelector(
      '.difference-label'
    ) as HTMLElement;

    const description = section.querySelector(
      '.difference-description'
    ) as HTMLElement;

    this.context = gsap.context(() => {

      // =================================
      // INITIAL STATE
      // =================================

      gsap.set([left, right], {
        opacity: 1,
        x: 0,
        y: 0
      });

      gsap.set(us, {
        scale: 1,
        x: 0,
        y: 0,
        force3D: false
      });

      gsap.set([label, description], {
        opacity: 1,
        y: 0
      });

      // =================================
      // MAIN SCROLL TIMELINE
      // =================================

      const timeline = gsap.timeline({

        scrollTrigger: {

          trigger: section,

          start: 'top top',

          end: '+=1000',

          pin: true,

          pinSpacing: true,

          scrub: 0.7,

          anticipatePin: 1,

          invalidateOnRefresh: true

        }

      });

      // =================================
      // PHASE 1
      // TEXT MOVES OUT
      // =================================

      timeline.to(
        left,
        {
          x: -100,
          opacity: 0,
          duration: 1,
          ease: 'none'
        },
        0
      );

      timeline.to(
        right,
        {
          x: 100,
          opacity: 0,
          duration: 1,
          ease: 'none'
        },
        0
      );

      // =================================
      // PHASE 2
      // US BECOMES PROMINENT
      // =================================

      timeline.to(
        us,
        {
          scale: 2.1,
          duration: 1.5,
          ease: 'none'
        },
        0
      );

      // =================================
      // PHASE 3
      // LABEL AND DESCRIPTION FADE
      // =================================

      timeline.to(
        label,
        {
          opacity: 0,
          y: -20,
          duration: 0.7,
          ease: 'none'
        },
        0.15
      );

      timeline.to(
        description,
        {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: 'none'
        },
        0.25
      );

    }, section);

    // Refresh after initial browser layout
    requestAnimationFrame(() => {

      ScrollTrigger.refresh();

    });

  }

  ngOnDestroy(): void {

    this.context?.revert();

  }

}
