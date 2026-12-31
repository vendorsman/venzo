
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-careers',
  imports: [
    CommonModule,
    FormsModule
  ],
  styleUrl: './careers.scss',
  templateUrl: './careers.html',
})
export class Careers {

  application = {
    fullName: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    linkedin: '',
    message: ''
  };

  selectedFile: File | null = null;

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private http: HttpClient) {}

  // Select Job Position
  selectPosition(position: string): void {
    this.application.position = position;
  }

  // Resume Upload
  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!allowedTypes.includes(file.type)) {
      this.errorMessage = 'Please upload a PDF or Word document.';
      this.selectedFile = null;
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'Resume size should not exceed 5 MB.';
      this.selectedFile = null;
      input.value = '';
      return;
    }

    this.selectedFile = file;
    this.errorMessage = '';

  }

  // Submit Application
  submitApplication(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (!this.selectedFile) {
      this.errorMessage = 'Please upload your resume.';
      return;
    }

    const formData = new FormData();

    Object.entries(this.application).forEach(([key, value]) => {
      formData.append(key, value);
    });

    formData.append('resume', this.selectedFile);

    this.isSubmitting = true;

    this.http.post(
      'https://localhost:7000/api/careers/apply',
      formData
    ).subscribe({

      next: () => {
        this.successMessage =
          'Your application has been submitted successfully!';

        this.resetForm();
        this.isSubmitting = false;
      },

      error: (error) => {
        console.error(error);

        this.errorMessage =
          'Unable to submit your application. Please try again.';

        this.isSubmitting = false;
      }

    });

  }

  // Reset Form
  resetForm(): void {

    this.application = {
      fullName: '',
      email: '',
      phone: '',
      position: '',
      experience: '',
      linkedin: '',
      message: ''
    };

    this.selectedFile = null;

  }

}
