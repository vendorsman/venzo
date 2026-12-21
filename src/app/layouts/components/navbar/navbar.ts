
import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

interface MenuLink {
    name: string;
    description: string;
    icon: string;
}

interface MenuGroup {
    heading: string;
    links: MenuLink[];
}

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './navbar.html',
    styleUrl: './navbar.scss'
})
export class Navbar {

    activeMenu: string | null = null;
    mobileMenuOpen = false;

    mobileMenus = [
        { name: 'Products', key: 'products' },
        { name: 'Solutions', key: 'solutions' },
        { name: 'Developers', key: 'developers' },
        { name: 'Resources', key: 'resources' }
    ];

    constructor(private elementRef: ElementRef) {}

    // OPEN MENU ON HOVER
openMenu(menu: string): void {
    this.activeMenu = menu;
}

// TOGGLE MENU ON CLICK
toggleMenu(menu: string): void {
    this.activeMenu =
        this.activeMenu === menu ? null : menu;
}

// CLOSE MENU
closeMenu(): void {
    this.activeMenu = null;
}

// TOGGLE MOBILE MENU
toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.activeMenu = null;
}

// CLOSE MOBILE MENU
closeMobileMenu(): void {
    this.activeMenu = null;
    this.mobileMenuOpen = false;
}

    // GET MENU GROUPS
    getGroups(menu: string): MenuGroup[] {

        switch (menu) {
            case 'products':
                return this.productGroups;

            case 'solutions':
                return this.solutionGroups;

            case 'developers':
                return this.developerGroups;

            case 'resources':
                return this.resourceGroups;

            default:
                return [];
        }
    }

    // GET ACTIVE DESKTOP MENU GROUPS
    getActiveGroups(): MenuGroup[] {
        return this.activeMenu
            ? this.getGroups(this.activeMenu)
            : [];
    }

    // CLICK OUTSIDE TO CLOSE
    @HostListener('document:click', ['$event'])
    onOutsideClick(event: MouseEvent): void {

        if (!this.elementRef.nativeElement.contains(event.target)) {
            this.closeMenu();
            this.mobileMenuOpen = false;
        }
    }

    // CLOSE DESKTOP MENU WHEN MOUSE LEAVES NAVBAR
onNavMouseLeave(): void {
    if (!this.mobileMenuOpen) {
        this.closeMenu();
    }
}

    // ESCAPE KEY TO CLOSE
    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeMenu();
        this.mobileMenuOpen = false;
    }

    // PRODUCT GROUPS
    productGroups: MenuGroup[] = [
        {
            heading: 'PLATFORM',
            links: [
                {
                    name: 'Overview',
                    description: 'Explore our platform',
                    icon: '✦'
                },
                {
                    name: 'Products',
                    description: 'Discover what we offer',
                    icon: '◈'
                },
                {
                    name: 'Integrations',
                    description: 'Connect your workflow',
                    icon: '⌘'
                }
            ]
        },
        {
            heading: 'SOLUTIONS',
            links: [
                {
                    name: 'For Startups',
                    description: 'Build and grow faster',
                    icon: '↗'
                },
                {
                    name: 'For Business',
                    description: 'Scale your operations',
                    icon: '◇'
                },
                {
                    name: 'For Teams',
                    description: 'Work better together',
                    icon: '◎'
                }
            ]
        }
    ];

    // SOLUTION GROUPS
    solutionGroups: MenuGroup[] = [
        {
            heading: 'BY BUSINESS',
            links: [
                {
                    name: 'Enterprise',
                    description: 'Solutions for large teams',
                    icon: '▦'
                },
                {
                    name: 'Startups',
                    description: 'Everything to get started',
                    icon: '✧'
                },
                {
                    name: 'Small Business',
                    description: 'Tools for growing teams',
                    icon: '◇'
                }
            ]
        },
        {
            heading: 'BY NEED',
            links: [
                {
                    name: 'Automation',
                    description: 'Simplify everyday work',
                    icon: '↗'
                },
                {
                    name: 'Analytics',
                    description: 'Make smarter decisions',
                    icon: '◷'
                },
                {
                    name: 'Collaboration',
                    description: 'Bring teams together',
                    icon: '◎'
                }
            ]
        }
    ];

    // DEVELOPER GROUPS
    developerGroups: MenuGroup[] = [
        {
            heading: 'BUILD',
            links: [
                {
                    name: 'Documentation',
                    description: 'Learn how everything works',
                    icon: '⌘'
                },
                {
                    name: 'API Reference',
                    description: 'Explore our APIs',
                    icon: '⌁'
                },
                {
                    name: 'Examples',
                    description: 'Explore code examples',
                    icon: '◇'
                }
            ]
        }
    ];

    // RESOURCE GROUPS
    resourceGroups: MenuGroup[] = [
        {
            heading: 'EXPLORE',
            links: [
                {
                    name: 'Blog',
                    description: 'Ideas and insights',
                    icon: '✧'
                },
                {
                    name: 'Guides',
                    description: 'Learn something new',
                    icon: '▤'
                },
                {
                    name: 'Help Centre',
                    description: 'Find answers',
                    icon: '?'
                }
            ]
        }
    ];
}
