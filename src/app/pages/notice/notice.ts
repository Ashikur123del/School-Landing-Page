import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

export type NoticeCategory = 'all' | 'exam' | 'academic' | 'holiday' | 'admission';

export interface NoticeItem {
  id: string;
  noticeNo: string;
  title: string;
  category: Exclude<NoticeCategory, 'all'>;
  categoryLabel: string;
  date: string;
  department: string;
  isPinned?: boolean;
  summary: string;
  details: string[];
  attachmentLabel?: string;
  attachmentUrl?: string; // ব্যাকএন্ড বা assets থেকে সরাসরি PDF URL থাকলে এখানে দেবেন
}

@Component({
  selector: 'app-notice',
  imports: [RouterLink],
  templateUrl: './notice.html',
  styleUrl: './notice.css',
})
export class Notice {
  bannerImage =
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80';

  selectedCategory = signal<NoticeCategory>('all');
  searchQuery = signal<string>('');
  selectedNotice = signal<NoticeItem | null>(null);

  categories: { key: NoticeCategory; label: string }[] = [
    { key: 'all', label: 'সকল নোটিশ' },
    { key: 'exam', label: 'পরীক্ষা' },
    { key: 'academic', label: 'একাডেমিক' },
    { key: 'holiday', label: 'ছুটি' },
    { key: 'admission', label: 'ভর্তি' },
  ];

  notices: NoticeItem[] = [
    {
      id: 'nt-1',
      noticeNo: 'AKC/2026/048',
      title: 'বার্ষিক ও প্রাক-নির্বাচনী পরীক্ষার সময়সূচি এবং সিট প্ল্যান প্রকাশ',
      category: 'exam',
      categoryLabel: 'পরীক্ষা',
      date: '১৯ ডিসেম্বর ২০২৬',
      department: 'পরীক্ষা নিয়ন্ত্রণ শাখা',
      isPinned: true,
      summary:
        'ষষ্ঠ থেকে দ্বাদশ শ্রেণির শিক্ষার্থীদের আসন্ন পরীক্ষার রুটিন, প্রবেশপত্র সংগ্রহের তারিখ ও কক্ষ বণ্টন প্রকাশ করা হয়েছে।',
      details: [
        'সকল শিক্ষার্থীকে নির্ধারিত বকেয়া পরিশোধ সাপেক্ষে অফিস থেকে প্রবেশপত্র সংগ্রহ করতে হবে।',
        'পরীক্ষা শুরুর ৩০ মিনিট আগে নিজ নিজ কক্ষে উপস্থিত থাকতে হবে।',
        'মোবাইল ফোন বা স্মার্টওয়াচ সম্পূর্ণ নিষিদ্ধ।',
      ],
      attachmentLabel: 'Exam_Routine_2026.pdf',
      // attachmentUrl: 'assets/notices/Exam_Routine_2026.pdf',
    },
    {
      id: 'nt-2',
      noticeNo: 'AKC/2026/047',
      title: 'নতুন শিক্ষাবর্ষে একাদশ ও মাধ্যমিক শাখায় ভর্তি বিজ্ঞপ্তি',
      category: 'admission',
      categoryLabel: 'ভর্তি',
      date: '১৫ ডিসেম্বর ২০২৬',
      department: 'ভর্তি কমিটি',
      isPinned: true,
      summary:
        'প্রভাত ও দিবা শিফটে বাংলা ও ইংরেজি ভার্সনের শূন্য আসনে অনলাইন ও অফলাইন আবেদন প্রক্রিয়া শুরু হয়েছে।',
      details: [
        'আবেদনের সাথে জন্মনিবন্ধন সনদ, পূর্ববর্তী শ্রেণির প্রশংসাপত্র ও পাসপোর্ট সাইজের ছবি সংযুক্ত করতে হবে।',
        'বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা শাখার নির্ধারিত আসন অনুযায়ী নির্বাচন সম্পন্ন করা হবে।',
      ],
      attachmentLabel: 'Admission_Circular.pdf',
      // attachmentUrl: 'assets/notices/Admission_Circular.pdf',
    },
    {
      id: 'nt-3',
      noticeNo: 'AKC/2026/045',
      title: 'শীতকালীন অবকাশ ও নিয়মিত ক্লাস পুনরায় শুরুর নির্দেশনা',
      category: 'holiday',
      categoryLabel: 'ছুটি',
      date: '১০ ডিসেম্বর ২০২৬',
      department: 'প্রশাসনিক শাখা',
      summary:
        'শীতকালীন ছুটির সময়সূচি এবং ছুটি শেষে নির্ধারিত শিফটে ক্লাস শুরুর তারিখ অভিভাবকদের অবগতির জন্য জানানো হলো।',
      details: [
        'ছুটিকালীন সময়ে জরুরি প্রশাসনিক কাজ সীমিত পরিসরে চালু থাকবে।',
        'ছুটি শেষে প্রথম দিন থেকেই ড্রেস কোড ও ডায়েরি বাধ্যতামূলক।',
      ],
    },
    {
      id: 'nt-4',
      noticeNo: 'AKC/2026/042',
      title: 'অভিভাবক-শিক্ষক সমন্বয় সভা ও উপস্থিতি পর্যালোচনা',
      category: 'academic',
      categoryLabel: 'একাডেমিক',
      date: '০৩ ডিসেম্বর ২০২৬',
      department: 'একাডেমিক কাউন্সিল',
      summary:
        'শিক্ষার্থীদের নিয়মিত উপস্থিতি, বাড়ির কাজ এবং পাঠোন্নতি নিয়ে শাখাভিত্তিক অভিভাবক সভা অনুষ্ঠিত হবে।',
      details: [
        'সকাল ১০:০০ টায় প্রভাত শিফট এবং দুপুর ২:০০ টায় দিবা শিফটের সভা অনুষ্ঠিত হবে।',
        'অভিভাবকদের সাথে শিক্ষার্থীর সর্বশেষ অ্যাসেসমেন্ট কার্ড আলোচনা করা হবে।',
      ],
      attachmentLabel: 'Guardian_Meeting_Schedule.pdf',
      // attachmentUrl: 'assets/notices/Guardian_Meeting_Schedule.pdf',
    },
  ];

  pinnedNotices = computed(() => this.notices.filter((n) => n.isPinned));

  filteredNotices = computed(() => {
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return this.notices.filter((n) => {
      const matchesCat = cat === 'all' || n.category === cat;
      const matchesQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.noticeNo.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.department.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  });

  selectCategory(cat: NoticeCategory): void {
    this.selectedCategory.set(cat);
  }

  onSearchInput(value: string): void {
    this.searchQuery.set(value);
  }

  clearFilters(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  openNoticeModal(notice: NoticeItem): void {
    this.selectedNotice.set(notice);
  }

  closeNoticeModal(): void {
    this.selectedNotice.set(null);
  }

  /**
   * প্রতিটি নোটিশ আলাদাভাবে ডাউনলোড করবে।
   * attachmentUrl থাকলে সরাসরি সেই ফাইলটি ডাউনলোড হবে,
   * না থাকলে ওই নোটিশের সম্পূর্ণ তথ্যসহ একটি ফাইল জেনারেট করে ডাউনলোড হবে।
   */
  downloadNotice(notice: NoticeItem, event?: MouseEvent): void {
    event?.stopPropagation();

    const safeBaseName = notice.noticeNo.replace(/[^\w\-]+/g, '_');

    if (notice.attachmentUrl) {
      const link = document.createElement('a');
      link.href = notice.attachmentUrl;
      link.download = notice.attachmentLabel || `${safeBaseName}.pdf`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    const lines = [
      `নোটিশ নং: ${notice.noticeNo}`,
      `শিরোনাম: ${notice.title}`,
      `ক্যাটাগরি: ${notice.categoryLabel}`,
      `তারিখ: ${notice.date}`,
      `শাখা: ${notice.department}`,
      '',
      'সারসংক্ষেপ:',
      notice.summary,
      '',
      'বিস্তারিত নির্দেশনা:',
      ...notice.details.map((d, i) => `${i + 1}. ${d}`),
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);

    const fileName = notice.attachmentLabel
      ? notice.attachmentLabel.replace(/\.pdf$/i, '.txt')
      : `${safeBaseName}.txt`;

    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}