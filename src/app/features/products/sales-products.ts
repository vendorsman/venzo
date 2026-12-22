
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Product {
  name: string;
  initial: string;
  subtitle: string;
  description: string;
  icon: string;
  features: string[];
  route: string;
}

@Component({
  selector: 'app-sales-products',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './sales-products.html',
  styleUrl: './sales-products.scss'
})
export class SalesProducts {

  searchText = '';

  products: Product[] = [

    {
      name: 'Hostel Management System',
      initial: 'H',
      subtitle: 'Smart Hostel Operations',
      description: 'Simplify hostel operations with one intelligent platform. Manage residents, rooms, fees and everyday activities effortlessly.',
      icon: 'fa-building',
      features: [
        'Resident Management',
        'Room Allocation',
        'Fee Management',
        'Attendance Tracking'
      ],
      route: '/products/sales/hostel-management'
    },

    {
      name: 'Employee Management System',
      initial: 'E',
      subtitle: 'Smarter Workforce Management',
      description: 'Bring your workforce operations together. Manage employee information, attendance, leave and daily activities in one place.',
      icon: 'fa-users',
      features: [
        'Employee Records',
        'Attendance Management',
        'Leave Management',
        'Workforce Reports'
      ],
      route: '/products/sales/employee-management'
    }

  ];

  get filteredProducts(): Product[] {

    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      product.description.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

}
