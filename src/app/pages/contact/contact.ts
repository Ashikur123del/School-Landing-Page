import { Component, afterNextRender, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

export interface ContactInfoCard {
  id: string;
  title: string;
  primaryValue: string;
  secondaryValue: string;
  badgeText: string;
  badgeClass: string;
  copyableValue?: string;
}

export interface QuickTemplate {
  label: string;
  topic: 'admission' | 'academic' | 'certificate' | 'general';
  text: string;
}

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private fb = inject(NonNullableFormBuilder);

  bannerImage =
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80';

  submitted = signal<boolean>(false);
  copiedFieldId = signal<string | null>(null);
  messageLength = signal<number>(0);

  submittedSummary = signal<{
    fullName: string;
    topicLabel: string;
    referenceId: string;
  } | null>(null);

  officeStatus = signal({
    isOpen: false,
    label: 'অফিস সময়সূচি: রবি–বৃহস্পতি (৮:৩০ – ২:৩০)',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  });

  private updateOfficeStatus(): void {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 4 = Thu, 5 = Fri, 6 = Sat
    const minutesNow = now.getHours() * 60 + now.getMinutes();
    const isWorkingDay = day >= 0 && day <= 4;
    const isOpenHours = minutesNow >= 8 * 60 + 30 && minutesNow <= 14 * 60 + 30;

    if (isWorkingDay && isOpenHours) {
      this.officeStatus.set({
        isOpen: true,
        label: 'অফিস বর্তমানে খোলা',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      });
      return;
    }

    this.officeStatus.set({
      isOpen: false,
      label: 'অফিস সময়সূচি: রবি–বৃহস্পতি (৮:৩০ – ২:৩০)',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    });
  }

  institutionCodes = [
    { label: 'EIIN', value: '108451' },
    { label: 'School Code', value: '1131' },
    { label: 'College Code', value: '1835' },
    { label: 'Thana Code', value: '19' },
  ];

  contactCards: ContactInfoCard[] = [
    {
      id: 'address',
      title: 'ক্যাম্পাস ও প্রশাসনিক ঠিকানা',
      primaryValue: 'এ. কে. স্কুল এন্ড কলেজ ক্যাম্পাস',
      secondaryValue: 'থানা কোড: ১৯ • প্রশাসনিক ও একাডেমিক ভবন',
      badgeText: 'Location',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 'phone',
      title: 'অফিস ও ভর্তি হেল্পলাইন',
      primaryValue: '+880 1XXX-XXXXXX',
      secondaryValue: 'ক্লিক করে নম্বর কপি করুন • ভর্তি ও দাপ্তরিক সহায়তা',
      badgeText: 'Phone',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      copyableValue: '+8801XXXXXXXXX',
    },
    {
      id: 'email',
      title: 'ইমেইল যোগাযোগ',
      primaryValue: 'info@akschoolcollege.edu.bd',
      secondaryValue: 'ক্লিক করে ইমেইল কপি করুন • দাপ্তরিক পত্র ও অনুসন্ধান',
      badgeText: 'Email',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      copyableValue: 'info@akschoolcollege.edu.bd',
    },
    {
      id: 'hours',
      title: 'অফিস ও পাঠদান সময়সূচি',
      primaryValue: 'রবিবার – বৃহস্পতিবার (সকাল ৮:৩০ – দুপুর ২:৩০)',
      secondaryValue: 'শুক্রবার ও শনিবার সাপ্তাহিক ছুটির দিন',
      badgeText: 'Office Hours',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
  ];

  topics = [
    { value: 'admission', label: 'ভর্তি সংক্রান্ত তথ্য (Admission)' },
    { value: 'academic', label: 'একাডেমিক ও ফলাফল (Academic)' },
    { value: 'certificate', label: 'প্রত্যয়নপত্র / ট্রান্সক্রিপ্ট / ছাড়পত্র' },
    { value: 'general', label: 'সাধারণ জিজ্ঞাসা ও মতামত' },
  ];

  quickTemplates: QuickTemplate[] = [
    {
      label: 'ভর্তি তথ্য',
      topic: 'admission',
      text: 'আসসালামু আলাইকুম। আমি কোন শ্রেণিতে ভর্তির যোগ্যতা, প্রয়োজনীয় কাগজপত্র এবং ভর্তি সময়সূচি সম্পর্কে জানতে চাই।',
    },
    {
      label: 'প্রত্যয়নপত্র / সনদ',
      topic: 'certificate',
      text: 'আসসালামু আলাইকুম। আমি আমার প্রয়োজনীয় প্রত্যয়নপত্র বা প্রশংসাপত্র উত্তোলনের নিয়ম ও প্রয়োজনীয় তথ্য জানতে চাই।',
    },
    {
      label: 'একাডেমিক জিজ্ঞাসা',
      topic: 'academic',
      text: 'আসসালামু আলাইকুম। শ্রেণি কার্যক্রম, পরীক্ষা বা একাডেমিক নোটিশ সংক্রান্ত বিষয়ে বিস্তারিত জানতে চাই।',
    },
  ];

  contactForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    email: ['', [Validators.email]],
    topic: ['admission' as 'admission' | 'academic' | 'certificate' | 'general', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(600)]],
  });

  constructor() {
    afterNextRender(() => this.updateOfficeStatus());
    this.contactForm.controls.message.valueChanges.subscribe((val) => {
      this.messageLength.set(val.length);
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  copyValue(cardId: string, value?: string): void {
    if (!value) return;
    navigator.clipboard?.writeText(value).catch(() => { });
    this.copiedFieldId.set(cardId);
    setTimeout(() => {
      if (this.copiedFieldId() === cardId) {
        this.copiedFieldId.set(null);
      }
    }, 1800);
  }

  applyTemplate(tpl: QuickTemplate): void {
    this.contactForm.patchValue({
      topic: tpl.topic,
      message: tpl.text,
    });
    this.contactForm.controls.message.markAsTouched();
    this.messageLength.set(tpl.text.length);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formVal = this.contactForm.getRawValue();
    const matchedTopic =
      this.topics.find((t) => t.value === formVal.topic)?.label ?? 'সাধারণ জিজ্ঞাসা';

    const randomCode = Math.floor(1000 + Math.random() * 9000);

    this.submittedSummary.set({
      fullName: formVal.fullName.trim(),
      topicLabel: matchedTopic,
      referenceId: `AKC-${randomCode}`,
    });
    this.submitted.set(true);
  }

  resetForm(): void {
    this.contactForm.reset({
      fullName: '',
      phone: '',
      email: '',
      topic: 'admission',
      message: '',
    });
    this.messageLength.set(0);
    this.submitted.set(false);
    this.submittedSummary.set(null);
  }
}