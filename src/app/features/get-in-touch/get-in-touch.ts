
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-get-in-touch',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './get-in-touch.html',
  styleUrl: './get-in-touch.scss'
})
export class GetInTouch {

  submitted = false;

  enquiry = {
    fullName: '',
    email: '',
    company: '',
    product: '',
    subject: '',
    message: ''
  };

  submitForm(): void {
    this.submitted = true;

    console.log('Enquiry Details:', this.enquiry);
  }

  resetForm(): void {
    this.submitted = false;

    this.enquiry = {
      fullName: '',
      email: '',
      company: '',
      product: '',
      subject: '',
      message: ''
    };
  }
}
