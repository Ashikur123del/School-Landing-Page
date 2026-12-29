import { Component, ChangeDetectorRef, OnInit, afterNextRender, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ContactService } from '../../services/contact/contact.service';
import {
  CONTACT_DEFAULT,
  ContactContent,
  ContactInfoCard,
  InstitutionCode,
} from '../../services/contact/contact.model';

export type { ContactInfoCard };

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
export class Contact implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private contactService = inject(ContactService);
  private cdr = inject(ChangeDetectorRef);

  bannerImage = CONTACT_DEFAULT.bannerImage;

  submitted = signal<boolean>(false);
  copiedFieldId = signal<string | null>(null);
  messageLength = signal<number>(0);

  institutionCodes = signal<InstitutionCode[]>([...CONTACT_DEFAULT.institutionCodes]);
  contactCards = signal<ContactInfoCard[]>([...CONTACT_DEFAULT.contactCards]);

  submittedSummary = signal<{
    fullName: string;
    topicLabel: string;
    referenceId: string;
  } | null>(null);

  officeStatus = signal({
    isOpen: false,
    label: 'অফিস সময়সূচি: রবি–বৃহস্পতি (৮:৩০ – ২:৩০)',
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
      label: 'অফিস সময়সূচি: রবি–বৃহস্পতি (৮:৩০ – ২:৩০)',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    });
  }

  topics = [
    { value: 'admission', label: 'ভর্তি সংক্রান্ত তথ্য (Admission)' },
    { value: 'academic', label: 'একাডেমিক ও ফলাফল (Academic)' },
    { value: 'certificate', label: 'প্রত্যয়নপত্র / ট্রান্সক্রিপ্ট / ছাড়পত্র' },
    { value: 'general', label: 'সাধারণ জিজ্ঞাসা ও মতামত' },
  ];

  quickTemplates: QuickTemplate[] = [
    {
      label: 'ভর্তি তথ্য',
      topic: 'admission',
      text: 'আসসালামু আলাইকুম। আমি কোন শ্রেণিতে ভর্তির যোগ্যতা, প্রয়োজনীয় কাগজপত্র এবং ভর্তি সময়সূচি সম্পর্কে জানতে চাই।',
    },
    {
      label: 'প্রত্যয়নপত্র / সনদ',
      topic: 'certificate',
      text: 'আসসালামু আলাইকুম। আমি আমার প্রয়োজনীয় প্রত্যয়নপত্র বা প্রশংসাপত্র উত্তোলনের নিয়ম ও প্রয়োজনীয় তথ্য জানতে চাই।',
    },
    {
      label: 'একাডেমিক জিজ্ঞাসা',
      topic: 'academic',
      text: 'আসসালামু আলাইকুম। শ্রেণি কার্যক্রম, পরীক্ষা বা একাডেমিক নোটিশ সংক্রান্ত বিষয়ে বিস্তারিত জানতে চাই।',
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

  ngOnInit(): void {
    this.contactService
      .getContact()
      .pipe(catchError(() => of(null)))
      .subscribe((data) => {
        if (data) this.applyContact(data);
        this.cdr.detectChanges();
      });
  }

  private applyContact(data: ContactContent): void {
    if (data.bannerImage) this.bannerImage = data.bannerImage;
    if (Array.isArray(data.institutionCodes) && data.institutionCodes.length) {
      this.institutionCodes.set(data.institutionCodes);
    }
    if (Array.isArray(data.contactCards) && data.contactCards.length) {
      this.contactCards.set(data.contactCards);
    }
  }

  get f() {
    return this.contactForm.controls;
  }

  copyValue(cardId: string, value?: string): void {
    if (!value) return;
    navigator.clipboard?.writeText(value).catch(() => {});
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
