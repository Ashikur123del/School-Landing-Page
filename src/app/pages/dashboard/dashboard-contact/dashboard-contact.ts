import { Component, OnInit, signal } from '@angular/core';
import {
  CONTACT_DEFAULT,
  ContactContent,
} from '../../../services/contact/contact.model';

@Component({
  selector: 'app-dashboard-contact',
  templateUrl: './dashboard-contact.html',
})
export class DashboardContact implements OnInit {
  // ডেমো ডেটা (পরে ব্যাকএন্ড থেকে সাবমিট করা ডেটা এখানে আসবে)
  submittedData = signal<ContactContent | null>(null);
  copiedId = signal<string | null>(null);

  ngOnInit(): void {
    this.loadSubmittedData();
  }

  loadSubmittedData(): void {
    // আপাতত ডেমো ডেটা সেট করা হয়েছে
    this.submittedData.set(CONTACT_DEFAULT);
  }

  copyValue(value: string | undefined, id: string): void {
    if (!value) return;
    navigator.clipboard.writeText(value);
    this.copiedId.set(id);
    setTimeout(() => this.copiedId.set(null), 1500);
  }
}