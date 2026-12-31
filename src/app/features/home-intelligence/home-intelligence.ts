
import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  signal
} from '@angular/core';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home-intelligence',
  standalone: true,
  templateUrl: './home-intelligence.html',
  styleUrl: './home-intelligence.scss'
})
export class HomeIntelligence implements AfterViewInit, OnDestroy {

  @ViewChild('section')
  section!: ElementRef<HTMLElement>;

  words = ['Startups', 'MSMEs', 'Enterprises'];

  currentWord = signal('Startups');

  private context?: gsap.Context;
  private animation?: gsap.core.Timeline;

  ngAfterViewInit(): void {
    const section = this.section.nativeElement;
    const word = section.querySelector('.changing-word') as HTMLElement;

    this.context = gsap.context(() => {

      gsap.set(word, {
        transformOrigin: 'center center'
      });

      this.animation = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'center center',
          end: '+=1100',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const index = Math.min(
              this.words.length - 1,
              Math.floor(self.progress * this.words.length)
            );

            if (this.currentWord() !== this.words[index]) {
              this.currentWord.set(this.words[index]);

              gsap.fromTo(word,
                {
                  opacity: 0,
                  y: 20,
                  scale: 0.92,
                  filter: 'blur(5px)'
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                  duration: 0.65,
                  ease: 'power3.out',
                  overwrite: true
                }
              );
            }
          }
        }
      });

      this.animation.to({}, {
        duration: 3,
        ease: 'none'
      });

    }, section);

    ScrollTrigger.refresh();
  }

  ngOnDestroy(): void {
    this.context?.revert();
  }
}
