
import { Component, signal, inject, DestroyRef } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WhatsappChat } from '../../shared/components/whatsapp-chat/whatsapp-chat';
import { Navbar } from '../../shared/navbar/navbar';
import { Footer } from '../../shared/footer/footer';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, WhatsappChat],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss'
})
export class MainLayout {

  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  isProductPage = signal(false);

  constructor() {
    this.checkRoute();

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(() => {
      this.checkRoute();
    });
  }

  private checkRoute(): void {
    const url = this.router.url.split('?')[0];

    this.isProductPage.set(
      url === '/products/hostel-management' ||
      url === '/products/employee-management'
    );
  }
}
