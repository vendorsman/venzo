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
  selector: 'app-different-section',
  standalone: true,
  templateUrl: './different-section.html',
  styleUrl: './different-section.scss'
})
export class DifferentSectionComponent
  implements AfterViewInit, OnDestroy {

  @ViewChild('differenceSection')
  differenceSection!: ElementRef<HTMLElement>;

  @ViewChild('leftCopy')
  leftCopy!: ElementRef<HTMLElement>;

  @ViewChild('rightCopy')
  rightCopy!: ElementRef<HTMLElement>;

  @ViewChild('usWord')
  usWord!: ElementRef<HTMLElement>;

  private animation?: gsap.core.Timeline;

  ngAfterViewInit(): void {

    const section = this.differenceSection.nativeElement;
    const left = this.leftCopy.nativeElement;
    const right = this.rightCopy.nativeElement;
    const us = this.usWord.nativeElement;

    this.animation = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=1400',
        scrub: 1.5,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    // Other text disappears smoothly

    this.animation.to(
      [left, right],
      {
        opacity: 0,
        y: -80,
        duration: 1,
        ease: 'none'
      },
      0
    );

    // US smoothly becomes medium-large

    this.animation.to(
      us,
      {
        scale: 2.5,
        duration: 1,
        ease: 'none'
      },
      0
    );

    // Supporting description fades away

    const description =
      section.querySelector('.difference-description');

    const label =
      section.querySelector('.difference-label');

    this.animation.to(
      [description, label],
      {
        opacity: 0,
        y: -30,
        duration: 0.6,
        ease: 'none'
      },
      0
    );

  }

  ngOnDestroy(): void {

    this.animation?.scrollTrigger?.kill();
    this.animation?.kill();

  }

}