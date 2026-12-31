
import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

interface MenuLink {
    name: string;
    description: string;
    icon: string;
    route: string;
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

    lastScrollY = 0;
    isNavbarVisible = true;

    mobileMenus = [
        { name: 'Products', key: 'products' },
        { name: 'Solutions', key: 'solutions' },
        { name: 'Services', key: 'services' },
        { name: 'Resources', key: 'resources' },
        { name: 'Industries', key: 'industries' }
    ];

    constructor(private elementRef: ElementRef) { }

    // OPEN MENU
    openMenu(menu: string): void {
        this.activeMenu = menu;
    }

    // TOGGLE MENU
    toggleMenu(menu: string): void {
        this.activeMenu =
            this.activeMenu === menu ? null : menu;
    }

    // CLOSE MENU
    closeMenu(): void {
        this.activeMenu = null;
    }

    // MOBILE MENU
    toggleMobileMenu(): void {
        this.mobileMenuOpen = !this.mobileMenuOpen;
        this.activeMenu = null;
    }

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

            case 'services':
                return this.serviceGroups;

            case 'resources':
                return this.resourceGroups;

            case 'industries':
                return this.industriesGroups;

            default:
                return [];
        }
    }

    getActiveGroups(): MenuGroup[] {
        return this.activeMenu
            ? this.getGroups(this.activeMenu)
            : [];
    }

    getExploreRoute(menu: string): string {
        const routes: Record<string, string> = {
            products: '/products',
            solutions: '/solutions',
            services: '/services',
            resources: '/resources',
            industries: '/industries'

        };

        return routes[menu] || '/';
    }

    // CLICK OUTSIDE
    @HostListener('document:click', ['$event'])
    onOutsideClick(event: MouseEvent): void {

        if (!this.elementRef.nativeElement.contains(event.target)) {
            this.closeMenu();
            this.mobileMenuOpen = false;
        }
    }

    // MOUSE LEAVE
    onNavMouseLeave(): void {
        if (!this.mobileMenuOpen) {
            this.closeMenu();
        }
    }

    // ESCAPE
    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeMenu();
        this.mobileMenuOpen = false;
    }

    // NAVBAR SCROLL
    @HostListener('window:scroll')
    onWindowScroll(): void {

        const currentScrollY = window.scrollY;

        if (currentScrollY <= 50) {

            this.isNavbarVisible = true;

        } else if (currentScrollY < this.lastScrollY) {

            this.isNavbarVisible = true;

        } else if (currentScrollY > this.lastScrollY) {

            this.isNavbarVisible = false;
            this.closeMenu();

        }

        this.lastScrollY = currentScrollY;
    }

    // PRODUCTS
    productGroups: MenuGroup[] = [

        {
            heading: 'PRODUCTS',
            links: [
                {
                    name: 'Hostel Management',
                    description: 'Manage hostel operations',
                    icon: '◈',
                    route: '/products/hostel-management'
                },
                {
                    name: 'Employee Management',
                    description: 'Manage your workforce',
                    icon: '⌘',
                    route: '/products/employee-management'
                },
                {
                    name: 'AI Chat Support',
                    description: 'Intelligent customer support',
                    icon: '✧',
                    route: '/products/ai-chat-support'
                }
            ]
        },

        {
            heading: 'SOLUTIONS',
            links: [
                {
                    name: 'For Startups',
                    description: 'Build and grow faster',
                    icon: '↗',
                    route: '/solutions/startups'
                },
                {
                    name: 'For Business',
                    description: 'Scale your operations',
                    icon: '◇',
                    route: '/solutions/business'
                },
                {
                    name: 'For Teams',
                    description: 'Work better together',
                    icon: '◎',
                    route: '/solutions/teams'
                }
            ]
        }

    ];

    // SOLUTIONS
    solutionGroups: MenuGroup[] = [

        {
            heading: 'BY BUSINESS',
            links: [
                {
                    name: 'Enterprise',
                    description: 'Solutions for large teams',
                    icon: '▦',
                    route: '/solutions/enterprise'
                },
                {
                    name: 'Startups',
                    description: 'Everything to get started',
                    icon: '✧',
                    route: '/solutions/startups'
                },
                {
                    name: 'Small Business',
                    description: 'Tools for growing teams',
                    icon: '◇',
                    route: '/solutions/small-business'
                }
            ]
        },

        {
            heading: 'BY NEED',
            links: [
                {
                    name: 'Automation',
                    description: 'Simplify everyday work',
                    icon: '↗',
                    route: '/solutions/automation'
                },
                {
                    name: 'Analytics',
                    description: 'Make smarter decisions',
                    icon: '◷',
                    route: '/solutions/analytics'
                },
                {
                    name: 'Collaboration',
                    description: 'Bring teams together',
                    icon: '◎',
                    route: '/solutions/collaboration'
                }
            ]
        }

    ];

    // SERVICES
    serviceGroups: MenuGroup[] = [

        {
            heading: 'DEVELOPMENT',
            links: [
                {
                    name: 'Web Development',
                    description: 'Modern business websites',
                    icon: '⌘',
                    route: '/features/web-services'
                },
                {
                    name: 'App Development',
                    description: 'Mobile and web applications',
                    icon: '◇',
                    route: '/features/appdev-services'
                },
                {
                    name: 'Software Development',
                    description: 'Custom software solutions',
                    icon: '▦',
                    route: '/features/custom-software'
                },
                {
                    name: 'Software Development',
                    description: 'Custom software solutions',
                    icon: '▦',
                    route: '/services/software-development'
                }
            ]
        },

        {
            heading: 'BUSINESS SERVICES',
            links: [
                {
                    name: 'IT Consulting',
                    description: 'Technology consulting',
                    icon: '✦',
                    route: '/services/it-consulting'
                },
                {
                    name: 'Staffing Solutions',
                    description: 'Flexible workforce solutions',
                    icon: '◎',
                    route: '/services/staffing'
                },
                {
                    name: 'Digital Marketing',
                    description: 'Grow your digital presence',
                    icon: '↗',
                    route: '/services/digital-marketing'
                },
                {
                    name: 'Software Development',
                    description: 'Custom software solutions',
                    icon: '▦',
                    route: '/services/software-development'
                }
            ]
        }

    ];

    // RESOURCES

    resourceGroups: MenuGroup[] = [
        {
            heading: 'EXPLORE',
            links: [
                {
                    name: 'Blog',
                    description: 'Ideas, insights and the latest updates',
                    icon: '✧',
                    route: '/blog'
                },
                {
                    name: 'Resources',
                    description: 'Explore useful business resources',
                    icon: '◈',
                    route: '/resources'
                },
                {
                    name: 'Guides',
                    description: 'Learn something new with practical guides',
                    icon: '▤',
                    route: '/guides'
                },
                {
                    name: 'Help Centre',
                    description: 'Find answers, support and assistance',
                    icon: '?',
                    route: '/help-centre'
                },
                {
                    name: 'Careers',
                    description: 'Explore career opportunities with us',
                    icon: '↗',
                    route: '/careers'
                }
            ]
        }
    ];

    // RESOURCES
    industriesGroups: MenuGroup[] = [

        {
            heading: 'EXPLORE',
            links: [
                {
                    name: 'Agriculture',
                    description: 'Ideas and insights',
                    icon: '✧',
                    route: '/blog'
                },
                {
                    name: 'Automobiles',
                    description: 'Learn something new',
                    icon: '▤',
                    route: '/guides'
                },
                {
                    name: 'Telecom',
                    description: 'Find answers',
                    icon: '?',
                    route: '/help'
                },
                {
                    name: 'Marketing',
                    description: 'Explore career opportunities',
                    icon: '↗',
                    route: '/careers'
                },
                {
                    name: 'Hospitality & Hotels',
                    description: 'Streamline hotel operations, staff management, guest experiences, and service requests with intelligent automation.',
                    icon: '↗',
                    route: '/careers'
                },
                {
                    name: 'Marketing',
                    description: 'Explore career opportunities',
                    icon: '↗',
                    route: '/careers'
                }
            ]
        }


    ];
}
