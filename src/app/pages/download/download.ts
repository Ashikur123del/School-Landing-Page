import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface DownloadItem {
  id: number;
  title: string;
  description: string;
  category: 'সিলেবাস' | 'রুটিন' | 'ফরম' | 'নোটিশ' | 'গাইডলাইন';
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  fileSize: string;
  updatedAt: string;
  academicYear: string;
  url: string;
}

@Component({
  selector: 'app-download',
  imports: [FormsModule],
  templateUrl: './download.html',
  styleUrl: './download.css',
})
export class Download {
  categories: Array<'সব' | DownloadItem['category']> = [
    'সব',
    'সিলেবাস',
    'রুটিন',
    'ফরম',
    'নোটিশ',
    'গাইডলাইন',
  ];

  selectedCategory = signal<'সব' | DownloadItem['category']>('সব');
  searchQuery = signal('');
  activeItem = signal<DownloadItem | null>(null);
  downloadedIds = signal<number[]>([]);

  downloads = signal<DownloadItem[]>([
    {
      id: 1,
      title: '২০২৭ শিক্ষাবর্ষের ষষ্ঠ থেকে দশম শ্রেণির সিলেবাস',
      description: 'জাতীয় শিক্ষাক্রম অনুযায়ী বাংলা, ইংরেজি, গণিত ও বিজ্ঞান বিষয়ের পূর্ণাঙ্গ সিলেবাস।',
      category: 'সিলেবাস',
      fileType: 'PDF',
      fileSize: '4.2 MB',
      updatedAt: '১৮ ডিসেম্বর, ২০২৬',
      academicYear: '২০২৭',
      url: '#',
    },
    {
      id: 2,
      title: 'একাদশ ও দ্বাদশ শ্রেণির ভর্তি আবেদন ফরম',
      description: 'বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা শাখায় ভর্তির জন্য নির্ধারিত আবেদনপত্র।',
      category: 'ফরম',
      fileType: 'PDF',
      fileSize: '1.1 MB',
      updatedAt: '১৫ ডিসেম্বর, ২০২৬',
      academicYear: '২০২৭',
      url: '#',
    },
    {
      id: 3,
      title: 'বার্ষিক পরীক্ষার ফলাফল ও নম্বরপত্র বিতরণ নির্দেশিকা',
      description: 'অভিভাবক ও শিক্ষার্থীদের নম্বরপত্র সংগ্রহের সময়সূচি ও প্রয়োজনীয় নিয়মাবলি।',
      category: 'নোটিশ',
      fileType: 'PDF',
      fileSize: '860 KB',
      updatedAt: '১২ ডিসেম্বর, ২০২৬',
      academicYear: '২০২৬',
      url: '#',
    },
    {
      id: 4,
      title: 'নতুন শিক্ষাবর্ষের সাপ্তাহিক ক্লাস রুটিন (স্কুল ও কলেজ)',
      description: 'শিফটভিত্তিক শ্রেণি সময়সূচি, শিক্ষক কোড ও ল্যাব পিরিয়ডের তালিকা।',
      category: 'রুটিন',
      fileType: 'XLSX',
      fileSize: '640 KB',
      updatedAt: '০৮ ডিসেম্বর, ২০২৬',
      academicYear: '২০২৭',
      url: '#',
    },
    {
      id: 5,
      title: 'শিক্ষার্থী পোষাক, শৃঙ্খলা ও আইডি কার্ড নীতিমালা',
      description: 'ক্যাম্পাসে উপস্থিতি, ইউনিফর্ম এবং মোবাইল অ্যাপ ব্যবহারের নির্দেশিকা।',
      category: 'গাইডলাইন',
      fileType: 'DOCX',
      fileSize: '1.5 MB',
      updatedAt: '০৩ ডিসেম্বর, ২০২৬',
      academicYear: '২০২৬–২০২৭',
      url: '#',
    },
    {
      id: 6,
      title: 'উপবৃত্তি ও টিউশন ফি মওকুফ আবেদন ফরম',
      description: 'যোগ্য শিক্ষার্থীদের বৃত্তি বা ফি সমন্বয়ের জন্য প্রয়োজনীয় প্রত্যয়ন ফরম।',
      category: 'ফরম',
      fileType: 'PDF',
      fileSize: '920 KB',
      updatedAt: '২৮ নভেম্বর, ২০২৬',
      academicYear: '২০২৬',
      url: '#',
    },
  ]);

  filteredDownloads = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.downloads().filter((item) => {
      const matchesCategory = category === 'সব' || item.category === category;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.fileType.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  selectCategory(category: 'সব' | DownloadItem['category']): void {
    this.selectedCategory.set(category);
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  openPreview(item: DownloadItem): void {
    this.activeItem.set(item);
  }

  closePreview(): void {
    this.activeItem.set(null);
  }

  markDownloaded(id: number): void {
    this.downloadedIds.update((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }

  isDownloaded(id: number): boolean {
    return this.downloadedIds().includes(id);
  }

  getFileBadgeClass(fileType: DownloadItem['fileType']): string {
    switch (fileType) {
      case 'PDF':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'XLSX':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  }
}