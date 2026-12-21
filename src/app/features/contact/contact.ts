
import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class contact implements OnInit, OnDestroy {

  // Calendar
  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  currentMonth!: Date;

  selectedDate: Date | null = null;
  selectedTime = '';

  // Booking status
  bookingConfirmed = false;

  // Form data
  formData = {
    name: '',
    email: '',
    mobile: '',
    message: ''
  };

  // Available business time slots
  allTimes: string[] = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM'
  ];

  // Real-time clock
  private currentTime = Date.now();
  private timer: ReturnType<typeof setInterval> | undefined;

  // India timezone
  private readonly timeZone = 'Asia/Kolkata';

  constructor() {
    const today = this.getISTDateParts();

    this.currentMonth = new Date(
      today.year,
      today.month - 1,
      1
    );
  }

  ngOnInit(): void {

    // Update availability every 30 seconds
    this.timer = setInterval(() => {
      this.refreshAvailability();
    }, 30000);

  }

  ngOnDestroy(): void {

    if (this.timer) {
      clearInterval(this.timer);
    }

  }

  // Current month name
  get monthName(): string {
    return this.currentMonth.toLocaleString('en-US', {
      month: 'long'
    });
  }

  get currentYear(): number {
    return this.currentMonth.getFullYear();
  }

  // Get today's date and time using IST
  private getISTDateParts() {

    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: this.timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date(this.currentTime));

    const getValue = (type: string): number => {
      return Number(parts.find(p => p.type === type)?.value);
    };

    return {
      year: getValue('year'),
      month: getValue('month'),
      day: getValue('day'),
      hour: getValue('hour'),
      minute: getValue('minute')
    };

  }

  // Convert date into YYYY-MM-DD
  private getDateKey(date: Date): string {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }

  // Today's IST date key
  private getTodayKey(): string {

    const today = this.getISTDateParts();

    return [
      today.year,
      String(today.month).padStart(2, '0'),
      String(today.day).padStart(2, '0')
    ].join('-');

  }

  // Current time in minutes
  private getCurrentMinutes(): number {

    const now = this.getISTDateParts();

    return (now.hour * 60) + now.minute;

  }

  // Convert 09:00 AM into minutes
  private convertTimeToMinutes(time: string): number {

    const [clock, period] = time.split(' ');

    let [hours, minutes] = clock.split(':').map(Number);

    if (period === 'PM' && hours !== 12) {
      hours += 12;
    }

    if (period === 'AM' && hours === 12) {
      hours = 0;
    }

    return (hours * 60) + minutes;

  }

  // Calendar days
  get calendarDays(): (number | null)[] {

    const year = this.currentYear;
    const month = this.currentMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const totalDays = new Date(year, month + 1, 0).getDate();

    const days: (number | null)[] = [];

    // Empty spaces before first date
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Actual dates
    for (let day = 1; day <= totalDays; day++) {
      days.push(day);
    }

    return days;

  }

  // Check whether a date is available
  isAvailable(day: number): boolean {

    const date = new Date(
      this.currentYear,
      this.currentMonth.getMonth(),
      day
    );

    return this.getDateKey(date) >= this.getTodayKey();

  }

  // Previous month
  previousMonth(): void {

    const today = this.getISTDateParts();

    const previous = new Date(
      this.currentYear,
      this.currentMonth.getMonth() - 1,
      1
    );

    const minimumMonth = new Date(
      today.year,
      today.month - 1,
      1
    );

    if (previous >= minimumMonth) {
      this.currentMonth = previous;
    }

  }

  // Next month
  nextMonth(): void {

    this.currentMonth = new Date(
      this.currentYear,
      this.currentMonth.getMonth() + 1,
      1
    );

  }

  // Select date
  selectDate(day: number): void {

    if (!this.isAvailable(day)) {
      return;
    }

    this.selectedDate = new Date(
      this.currentYear,
      this.currentMonth.getMonth(),
      day
    );

    // Reset previously selected time
    this.selectedTime = '';

  }

  // Check selected date
  isSelected(day: number): boolean {

    if (!this.selectedDate) {
      return false;
    }

    const date = new Date(
      this.currentYear,
      this.currentMonth.getMonth(),
      day
    );

    return this.getDateKey(date) ===
      this.getDateKey(this.selectedDate);

  }

  // Filter available time slots automatically
  get availableTimes(): string[] {

    if (!this.selectedDate) {
      return [];
    }

    const selectedKey = this.getDateKey(this.selectedDate);
    const todayKey = this.getTodayKey();

    // Past dates have no slots
    if (selectedKey < todayKey) {
      return [];
    }

    // Future dates show all slots
    if (selectedKey > todayKey) {
      return [...this.allTimes];
    }

    // Today's expired slots are hidden
    const currentMinutes = this.getCurrentMinutes();

    return this.allTimes.filter(time => {

      const slotMinutes = this.convertTimeToMinutes(time);

      return slotMinutes > currentMinutes;

    });

  }

  // Select time
  selectTime(time: string): void {

    // Recheck availability before selecting
    if (!this.availableTimes.includes(time)) {
      this.selectedTime = '';
      return;
    }

    this.selectedTime = time;

  }

  // Check whether selected booking is still valid
  private isBookingValid(): boolean {

    if (!this.selectedDate || !this.selectedTime) {
      return false;
    }

    const selectedKey = this.getDateKey(this.selectedDate);
    const todayKey = this.getTodayKey();

    if (selectedKey < todayKey) {
      return false;
    }

    if (selectedKey > todayKey) {
      return true;
    }

    return this.convertTimeToMinutes(this.selectedTime) >
      this.getCurrentMinutes();

  }

  // Refresh availability using real-time clock
  private refreshAvailability(): void {

    this.currentTime = Date.now();

    // Remove an expired selection
    if (this.selectedDate) {

      const selectedKey = this.getDateKey(this.selectedDate);

      if (selectedKey < this.getTodayKey()) {

        this.selectedDate = null;
        this.selectedTime = '';

      } else if (
        this.selectedTime &&
        !this.isBookingValid()
      ) {

        this.selectedTime = '';

      }

    }

  }

  // Confirm booking
  confirmBooking(form: NgForm): void {

    // Update current time before confirmation
    this.currentTime = Date.now();

    if (!form.valid || !this.isBookingValid()) {

      this.selectedTime = '';

      return;

    }

    this.bookingConfirmed = true;

    console.log('Booking Details:', {
      date: this.selectedDate,
      time: this.selectedTime,
      ...this.formData
    });

  }

}
