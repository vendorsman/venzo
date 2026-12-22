import { Component } from '@angular/core';

@Component({
  selector: 'app-client-marquee',
  standalone: true,
  templateUrl: './client-marquee.html',
  styleUrl: './client-marquee.scss'
})
export class ClientMarquee {

  clients = [
    { name: 'Google', logo: 'assets/images/clients/google.svg' },
    { name: 'Microsoft', logo: 'assets/images/clients/microsoft.svg' },
    { name: 'Amazon', logo: 'assets/images/clients/amazon.svg' },
    { name: 'Adobe', logo: 'assets/images/clients/adobe.svg' },
    { name: 'Meta', logo: 'assets/images/clients/meta.svg' },
    { name: 'IBM', logo: 'assets/images/clients/ibm.svg' },
    { name: 'Oracle', logo: 'assets/images/clients/oracle.svg' },
    { name: 'Intel', logo: 'assets/images/clients/intel.svg' }
  ];

}