import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  content: string;
  category: 'একাডেমিক' | 'পরীক্ষা' | 'অনুষ্ঠান' | 'ভর্তি' | 'অর্জন';
  date: string;
  author: string;
  image: string;
  featured?: boolean;
}

@Component({
  selector: 'app-news',
  imports: [FormsModule],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  categories: Array<'সব' | NewsItem['category']> = [
    'সব',
    'একাডেমিক',
    'পরীক্ষা',
    'অনুষ্ঠান',
    'ভর্তি',
    'অর্জন',
  ];

  selectedCategory = signal<'সব' | NewsItem['category']>('সব');
  searchQuery = signal('');
  activeNews = signal<NewsItem | null>(null);

  allNews = signal<NewsItem[]>([
    {
      id: 1,
      title: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী অনুষ্ঠান ২০২৬ সফলভাবে সম্পন্ন',
      summary:
        'এ. কে. স্কুল এন্ড কলেজের মাঠ প্রাঙ্গণে দিনব্যাপী উৎসবমুখর পরিবেশে বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরস্কার বিতরণী অনুষ্ঠিত হয়েছে।',
      content:
        'গত সপ্তাহে এ. কে. স্কুল এন্ড কলেজের নিজস্ব খেলার মাঠে বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬ অনুষ্ঠিত হয়। এতে স্কুল ও কলেজ শাখার কয়েক শতাধিক শিক্ষার্থী দৌড়, দীর্ঘ লম্ফ, গোলক নিক্ষেপ ও বিভিন্ন ঐতিহ্যবাহী খেলায় অংশগ্রহণ করে। অনুষ্ঠানে প্রধান অতিথি হিসেবে উপস্থিত ছিলেন প্রতিষ্ঠানের অধ্যক্ষ ও গভর্নিং বডির সদস্যবৃন্দ। বিজয়ী শিক্ষার্থীদের মাঝে মেডেল ও সনদপত্র বিতরণ করা হয়।',
      category: 'অনুষ্ঠান',
      date: '১৮ ডিসেম্বর, ২০২৬',
      author: 'প্রশাসনিক দপ্তর',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80',
      featured: true,
    },
    {
      id: 2,
      title: '২০২৭ শিক্ষাবর্ষে ষষ্ঠ ও একাদশ শ্রেণিতে ভর্তি আবেদন শুরু',
      summary:
        'আগ্রহী শিক্ষার্থী ও অভিভাবকদের অনলাইনে নির্ধারিত সময়ের মধ্যে ভর্তি ফরম পূরণের জন্য অনুরোধ করা হচ্ছে।',
      content:
        'আগামী শিক্ষাবর্ষে ষষ্ঠ শ্রেণি ও একাদশ শ্রেণিতে (বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা শাখা) ভর্তি কার্যক্রম শুরু হয়েছে। শিক্ষার্থীরা স্কুলের ওয়েবসাইট অথবা সরাসরি অফিস কক্ষ থেকে ভর্তি ফরম সংগ্রহ ও জমা দিতে পারবে। আবেদনের শেষ তারিখ, প্রয়োজনীয় কাগজপত্র এবং লটারি/পরীক্ষার সময়সূচি নোটিশ বোর্ডে প্রকাশ করা হয়েছে।',
      category: 'ভর্তি',
      date: '১৫ ডিসেম্বর, ২০২৬',
      author: 'ভর্তি কমিটি',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'বার্ষিক পরীক্ষার ফলাফল প্রকাশ ও নম্বরপত্র বিতরণ সূচি',
      summary:
        'স্কুল শাখার সকল শ্রেণির বার্ষিক পরীক্ষার ফলাফল আগামী ২৪ ডিসেম্বর সকাল ১০টায় প্রকাশিত হবে।',
      content:
        '২০২৬ শিক্ষাবর্ষের সকল শ্রেণির বার্ষিক পরীক্ষার ফলাফল আগামী ২৪ ডিসেম্বর সকাল ১০:০০ ঘটিকায় ওয়েবসাইট ও নোটিশ বোর্ডে প্রকাশ করা হবে। ফলাফল প্রকাশের পর নির্ধারিত শ্রেণিকক্ষ থেকে অভিভাবকদের উপস্থিতিতে নম্বরপত্র বিতরণ করা হবে। কোনো শিক্ষার্থীর ফলাফল নিয়ে প্রশ্ন থাকলে ৩ দিনের মধ্যে প্রধান শিক্ষক বরাবর আবেদন করা যাবে।',
      category: 'পরীক্ষা',
      date: '১২ ডিসেম্বর, ২০২৬',
      author: 'পরীক্ষা নিয়ন্ত্রক',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      title: 'জাতীয় বিজ্ঞান অলিম্পিয়াডে আমাদের শিক্ষার্থীদের গৌরবময় সাফল্য',
      summary:
        'বিভাগীয় পর্যায়ের বিজ্ঞান অলিম্পিয়াডে এ. কে. স্কুল এন্ড কলেজের বিজ্ঞান ক্লাব প্রথম স্থান অর্জন করেছে।',
      content:
        'ঢাকা বিভাগীয় বিজ্ঞান অলিম্পিয়াডে আমাদের কলেজের দশম ও একাদশ শ্রেণির শিক্ষার্থীদের একটি দল “স্মার্ট সোলার ইরিগেশন সিস্টেম” প্রজেক্ট উপস্থাপন করে প্রথম স্থান অর্জন করেছে। এই অর্জনের জন্য প্রতিষ্ঠানের পক্ষ থেকে অংশগ্রহণকারী সকল শিক্ষার্থী এবং তত্ত্বাবধায়ক শিক্ষকদের আন্তরিক অভিনন্দন জানানো হচ্ছে।',
      category: 'অর্জন',
      date: '০৮ ডিসেম্বর, ২০২৬',
      author: 'বিজ্ঞান ক্লাব',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      title: 'শীতকালীন অবকাশ ও নতুন ক্লাস রুটিন সংক্রান্ত বিজ্ঞপ্তি',
      summary:
        'আগামী ২৫ ডিসেম্বর থেকে ০২ জানুয়ারি পর্যন্ত শীতকালীন অবকাশ উপলক্ষে সকল শ্রেণি কার্যক্রম বন্ধ থাকবে।',
      content:
        'সংশ্লিষ্ট সকল শিক্ষার্থী, শিক্ষক ও অভিভাবকদের অবগতির জন্য জানানো যাচ্ছে যে, শীতকালীন অবকাশ ও বড়দিন উপলক্ষে আগামী ২৫ ডিসেম্বর ২০২৬ থেকে ০২ জানুয়ারি ২০২৭ পর্যন্ত প্রতিষ্ঠানের সকল একাডেমিক কার্যক্রম বন্ধ থাকবে। ০৩ জানুয়ারি থেকে নতুন সময়সূচি অনুযায়ী নিয়মিত ক্লাস শুরু হবে। তবে প্রশাসনিক অফিস সীমিত পরিসরে খোলা থাকবে।',
      category: 'একাডেমিক',
      date: '০৫ ডিসেম্বর, ২০২৬',
      author: 'প্রধান শিক্ষকের কার্যালয়',
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 6,
      title: 'মহান বিজয় দিবস উপলক্ষে আলোচনা সভা ও সাংস্কৃতিক অনুষ্ঠান',
      summary:
        '১৬ ডিসেম্বর যথাযোগ্য মর্যাদায় মহান বিজয় দিবস উদযাপন ও চিত্রাঙ্কন প্রতিযোগিতা অনুষ্ঠিত হবে।',
      content:
        'মহান বিজয় দিবস উপলক্ষে এ. কে. স্কুল এন্ড কলেজ প্রাঙ্গণে সূর্যোদয়ের সাথে সাথে জাতীয় পতাকা উত্তোলন, শহিদদের স্মরণে পুষ্পস্তবক অর্পণ, আলোচনা সভা, রচনা ও চিত্রাঙ্কন প্রতিযোগিতার আয়োজন করা হয়েছে। সকল শিক্ষার্থীকে নির্ধারিত ইউনিফর্মে সকাল ৮টার মধ্যে উপস্থিত থাকার জন্য নির্দেশ দেওয়া হলো।',
      category: 'অনুষ্ঠান',
      date: '০১ ডিসেম্বর, ২০২৬',
      author: 'সাংস্কৃতিক কমিটি',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
    },
  ]);

  featuredNews = computed(() =>
    this.allNews().find((item) => item.featured) ?? this.allNews()[0]
  );

  filteredNews = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allNews().filter((item) => {
      const matchesCategory = category === 'সব' || item.category === category;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  });

  selectCategory(cat: 'সব' | NewsItem['category']): void {
    this.selectedCategory.set(cat);
  }

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
  }

  openModal(item: NewsItem): void {
    this.activeNews.set(item);
  }

  closeModal(): void {
    this.activeNews.set(null);
  }

  getCategoryBadgeClass(category: NewsItem['category']): string {
    switch (category) {
      case 'পরীক্ষা':
        return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'ভর্তি':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'অনুষ্ঠান':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'অর্জন':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  }
}