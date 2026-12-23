import { Component } from '@angular/core';

@Component({
  selector: 'app-client-marquee',
  standalone: true,
  templateUrl: './client-marquee.html',
  styleUrl: './client-marquee.scss'
})
export class ClientMarquee {

  clients = [
    { name: 'IBM', logo: 'assets/images/IBM-logo.png' },
    { name: 'Google', logo: 'assets/images/google-logo.png' },
    { name: 'Microsoft', logo: 'assets/images/fldec-logo.jfif' },
    { name: 'Amazon', logo: 'assets/images/amazon-logo.png' },
    { name: 'Adobe', logo: 'assets/images/hns-logo.png' },
    { name: 'Meta', logo: 'assets/images/Zoho-logo.jfif' },
    { name: 'Oracle', logo: 'assets/images/oracle-logo.png' }
  ];

}