
import {
  Component,
  ElementRef,
  ViewChild,
  HostListener,
  signal,
  OnDestroy
} from '@angular/core';

@Component({
  selector: 'app-industries',
  standalone: true,
  templateUrl: './industries.html',
  styleUrl: './industries.scss'
})
export class Industries implements OnDestroy {

  @ViewChild('section')
  section!: ElementRef<HTMLElement>;

  words = ['Startups', 'MSMEs', 'Enterprises'];

  currentWord = signal('Startups');
  isVisible = signal(true);

  private lastIndex = 0;
  private timer?: ReturnType<typeof setTimeout>;

  @HostListener('window:scroll')
  onScroll(): void {

    if (!this.section) return;

    const rect = this.section.nativeElement.getBoundingClientRect();

    // Start changing when section reaches screen center
    const startPoint = window.innerHeight / 2;

    const progress = startPoint - rect.top;

    if (progress < 0) return;

    // Change words at 220px intervals
    const index = Math.min(
      this.words.length - 1,
      Math.floor(progress / 220)
    );

    if (index === this.lastIndex) return;

    this.lastIndex = index;

    clearTimeout(this.timer);

    this.isVisible.set(false);

    this.timer = setTimeout(() => {
      this.currentWord.set(this.words[index]);
      this.isVisible.set(true);
    }, 250);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
