
import { Routes } from '@angular/router';

// Main pages
import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Products } from './features/products/products';
import { Services } from './features/services/services';
import { Careers } from './features/careers/careers';
import { Contact } from './features/contact/contact';
import { Solutions } from './features/solutions/solutions';
import { HostelManagement } from './features/products/hostel-management/hostel-management';
import { LetsConnect } from './features/lets-connect/lets-connect';
import { EmployeeManagement } from './features/products/employee-management/employee-management';
import { GetInTouch } from './features/get-in-touch/get-in-touch';
import { Blog } from './features/blog/blog';
import { WebServices } from './features/web-services/web-services';
import { CustomSoftware } from './features/custom-software/custom-software';
import { AppdevServices } from './features/appdev-services/appdev-services';
import { Resources } from './features/resources/resources';
export const routes: Routes = [

  // Home
  {
    path: '',
    component: Home,
    pathMatch: 'full'
  },

  // Company
  {
    path: 'about',
    component: About
  },
  {
    path: 'careers',
    component: Careers
  },
  {
    path: 'contact',
    component: Contact
  },

  // Products
  {
    path: 'products',
    component: Products
  },

  // Industries


  // Services
  {
    path: 'services',
    component: Services
  },

  // Solutions
  {
    path: 'solutions',
    component: Solutions
  },
  {
    path: 'get-in-touch',
    component: GetInTouch
  },
  {
    path: 'blog',
    component: Blog
  },
  {
    path: 'resources',
    component: Resources
  },
  {
    path: 'features/web-services',
    component: WebServices
  },
  {
    path: 'features/appdev-services',
    component: AppdevServices
  },
  {
    path: 'features/custom-software',
    component: CustomSoftware
  },
  {
    path: 'products/hostel-management',
    component: HostelManagement
  },
  {
    path: 'lets-connect',
    component: LetsConnect
  },
  {
    path: 'products/employee-management',
    component: EmployeeManagement
  },

  // Unknown routes (temporary fallback)
  {
    path: '**',
    redirectTo: ''
  }

];
