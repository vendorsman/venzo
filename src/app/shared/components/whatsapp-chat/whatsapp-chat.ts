import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-whatsapp-chat',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './whatsapp-chat.html',
  styleUrl: './whatsapp-chat.scss'
})
export class WhatsappChat {

  isOpen = false;
  message = '';

  // Replace with your business WhatsApp number
  whatsappNumber = '91XXXXXXXXXX';

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    const text = this.message.trim();

    if (!text) return;

    const url = `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank');

    this.message = '';
  }
}