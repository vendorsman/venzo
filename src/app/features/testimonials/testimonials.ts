
import {
  AfterViewInit,
  OnDestroy,
  Component,
  ElementRef,
  ViewChildren,
  QueryList
} from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  displayedQuote: string;
  isVisible: boolean;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss'
})
export class Testimonials implements AfterViewInit, OnDestroy {

  @ViewChildren('testimonialCard')
  testimonialCards!: QueryList<ElementRef<HTMLElement>>;

  testimonials: Testimonial[] = [

    {
      name: 'Rishi',
      role: 'Softecindia',
      quote: 'A trusted partnership built on collaboration, innovation and a shared vision for meaningful results.',
      displayedQuote: '',
      isVisible: false
    },

    {
      name: 'Prem Mukerjee',
      role: 'Event Management',
      quote: 'Strong business relationships begin with understanding requirements and delivering solutions that create value.',
      displayedQuote: '',
      isVisible: false
    },

    {
      name: 'Roshini',
      role: 'R&M Eventz',
      quote: 'Every successful project reflects teamwork, clear communication and a commitment to quality.',
      displayedQuote: '',
      isVisible: false
    },

    {
      name: 'And Many More',
      role: 'Our Growing Client Network',
      quote: '',
      displayedQuote: '',
      isVisible: false
    }

  ];

  // Words and short phrases for the typing animation
  private typingTexts: string[] = [
    'Good',
    'Great!',
    'Amazing!',
    'Excellent!',
    'Wonderful!',
    'Thank you!',
    'Awesome!'
  ];

  private phraseIndex = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {

    this.observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          const index = this.testimonialCards
            .toArray()
            .findIndex(card => card.nativeElement === entry.target);

          // Animate only the last card
          if (index !== 3) return;

          const testimonial = this.testimonials[3];

          if (entry.isIntersecting) {

            if (!testimonial.isVisible) {
              testimonial.isVisible = true;
              this.phraseIndex = 0;
              this.startTyping();
            }

          } else {

            testimonial.isVisible = false;
            this.clearTimer();

            // Clear the text when the card leaves the viewport
            testimonial.displayedQuote = '';

          }

        });

      },
      {
        threshold: 0.25
      }
    );

    // Observe only the fourth card
    const lastCard = this.testimonialCards.get(3);

    if (lastCard) {
      this.observer.observe(lastCard.nativeElement);
    }

  }

  // START TYPING
  private startTyping(): void {

    if (!this.testimonials[3].isVisible) return;

    const testimonial = this.testimonials[3];

    const currentText = this.typingTexts[this.phraseIndex];

    let position = 0;

    testimonial.displayedQuote = '';

    const type = () => {

      if (!testimonial.isVisible) return;

      if (position < currentText.length) {

        testimonial.displayedQuote =
          currentText.substring(0, position + 1);

        position++;

        // Typing speed
        this.timer = setTimeout(type, 140);

      } else {

        // Pause after completing the word
        this.timer = setTimeout(() => {
          this.startErasing();
        }, 1200);

      }

    };

    type();

  }

  // START ERASING
  private startErasing(): void {

    const testimonial = this.testimonials[3];

    const erase = () => {

      if (!testimonial.isVisible) return;

      if (testimonial.displayedQuote.length > 0) {

        testimonial.displayedQuote =
          testimonial.displayedQuote.slice(0, -1);

        // Erasing speed
        this.timer = setTimeout(erase, 90);

      } else {

        // Move to next phrase
        this.phraseIndex =
          (this.phraseIndex + 1) % this.typingTexts.length;

        // Small pause before typing next phrase
        this.timer = setTimeout(() => {
          this.startTyping();
        }, 350);

      }

    };

    erase();

  }

  // CLEAR TIMER
  private clearTimer(): void {

    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = undefined;
    }

  }

  ngOnDestroy(): void {

    this.observer?.disconnect();

    this.clearTimer();

  }

}
