import { Component, ChangeDetectorRef, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CURRICULUM_DEFAULT, CurriculumContent } from '../../../services/pages/pages.model';

const STORAGE_KEY = 'curriculum-dummy-data-en';

const BASE = CURRICULUM_DEFAULT;
const stat = (i: number, value: string, label: string) => ({ ...BASE.stats[i % BASE.stats.length], value, label });
type Text = 'stage' | 'stageLabel' | 'title' | 'classes' | 'summary' | 'coreSubjects' | 'streams';
const program = (i: number, text: Pick<CurriculumContent['programs'][number], Text>) => ({
  ...BASE.programs[i % BASE.programs.length],
  ...text,
});

const DUMMY_DATA: CurriculumContent = {
  bannerImage: BASE.bannerImage,
  stats: [stat(0, '3', 'Academic Levels'), stat(1, '1–12', 'Classes'), stat(2, '3', 'Streams')],
  programs: [
    program(0, {
      stage: 'primary-junior',
      stageLabel: 'Primary & Junior',
      title: 'Building Strong Foundations',
      classes: 'Class 1–8',
      summary: 'Focus on language, numeracy, curiosity and good habits.',
      coreSubjects: ['Bangla', 'English', 'Mathematics', 'Science'],
      streams: [],
    }),
    program(1, {
      stage: 'secondary',
      stageLabel: 'SSC',
      title: 'Secondary Education',
      classes: 'Class 9–10',
      summary: 'Preparation for the SSC examination with stream-based study.',
      coreSubjects: ['Bangla', 'English', 'Mathematics', 'ICT'],
      streams: ['Science', 'Business Studies', 'Humanities'],
    }),
    program(2, {
      stage: 'higher-secondary',
      stageLabel: 'HSC',
      title: 'Higher Secondary Education',
      classes: 'Class 11–12',
      summary: 'Preparation for the HSC examination and university admission.',
      coreSubjects: ['Bangla', 'English', 'ICT'],
      streams: ['Science', 'Business Studies', 'Humanities'],
    }),
  ],
  assessmentGuidelines: [
    'Regular class tests are held throughout the term.',
    'Practical work and assignments count toward assessment.',
    'Progress reports are shared with guardians.',
  ],
};
type Program = CurriculumContent['programs'][number];
type ChipKey = 'coreSubjects' | 'streams';

@Component({
  selector: 'app-dashboard-curriculum',
  imports: [FormsModule],
  templateUrl: './dashboard-curriculum.html',
})
export class DashboardCurriculum implements OnInit {
  private cdr = inject(ChangeDetectorRef);

  form: CurriculumContent = clone(DUMMY_DATA);
  processing = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  activeSection = signal('banner');

  readonly inputCls =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  readonly sections = [
    { id: 'banner', icon: '🖼️', label: 'Banner' },
    { id: 'stats', icon: '📊', label: 'Statistics' },
    { id: 'programs', icon: '📚', label: 'Programs' },
    { id: 'guidelines', icon: '📝', label: 'Assessment Rules' },
  ];

  readonly stageOptions = [
    { value: 'primary-junior', label: 'Primary & Junior' },
    { value: 'secondary', label: 'Secondary (SSC)' },
    { value: 'higher-secondary', label: 'Higher Secondary (HSC)' },
  ];

  private readonly badgeClasses = [
    'bg-blue-50 text-blue-700 border-blue-200',
    'bg-emerald-50 text-emerald-700 border-emerald-200',
    'bg-indigo-50 text-indigo-700 border-indigo-200',
  ];

  openId = signal('');

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.clearMessages();
    // Later: GET from the API here
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      this.form = saved ? (JSON.parse(saved) as CurriculumContent) : clone(DUMMY_DATA);
    } catch {
      this.form = clone(DUMMY_DATA);
    }
  }

  save(): void {
    if (this.processing()) return;
    this.clearMessages();
    // Later: POST this.form to the database here
    console.log('Curriculum payload:', this.form);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.form));
      this.successMessage.set('Saved (demo, in this browser only).');
    } catch {
      this.errorMessage.set('Browser storage is full. Use a smaller image.');
    }
  }

  addStat(): void {
    this.form.stats.push({ value: '', label: '', bgClass: 'bg-blue-50/70', textClass: 'text-blue-700' });
  }

  removeStat(index: number): void {
    if (this.form.stats.length > 1) this.form.stats.splice(index, 1);
  }

  addProgram(): void {
    const index = this.form.programs.length;
    const id = `program-${Date.now()}-${index}`;
    this.form.programs.push({
      id,
      stage: 'primary-junior',
      stageLabel: '',
      title: '',
      classes: '',
      summary: '',
      coreSubjects: [],
      streams: [],
      badgeClass: this.badgeClasses[index % this.badgeClasses.length],
    });
    this.openId.set(id);
  }

  removeProgram(index: number): void {
    this.form.programs.splice(index, 1);
  }

  toggle(id: string): void {
    this.openId.update((current) => (current === id ? '' : id));
  }

  addChip(program: Program, key: ChipKey, input: HTMLInputElement): void {
    const value = input.value.trim();
    if (value) (program[key] ??= []).push(value);
    input.value = '';
  }

  removeChip(program: Program, key: ChipKey, index: number): void {
    program[key]?.splice(index, 1);
  }

  addGuideline(): void {
    this.form.assessmentGuidelines.push('');
  }

  removeGuideline(index: number): void {
    this.form.assessmentGuidelines.splice(index, 1);
  }

  imageText(value: string): string {
    if (!value) return 'Choose an image from your PC';
    return value.startsWith('data:') ? 'Image selected from PC' : value;
  }

  // This page only has a banner image (index -1)
  setImage(_index: number, value: string): void {
    this.form.bannerImage = value;
  }

  pasteUrl(index: number): void {
    const url = window.prompt('Enter the image link (URL)')?.trim();
    if (url) this.setImage(index, url);
  }

  onFileSelected(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (file) void this.useFile(file, index);
  }

  onDrop(event: DragEvent, index: number): void {
    event.preventDefault();
    const file = event.dataTransfer?.files?.[0];
    if (file) void this.useFile(file, index);
  }

  private clearMessages(): void {
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  private async useFile(file: File, index: number): Promise<void> {
    if (this.processing()) return;
    this.clearMessages();
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      this.errorMessage.set('Please choose a JPG, PNG or WEBP image (max 10 MB).');
      return;
    }

    this.processing.set(true);
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(bitmap.width, 1600);
      canvas.height = Math.round((bitmap.height * canvas.width) / bitmap.width);
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      this.setImage(index, canvas.toDataURL('image/jpeg', 0.75));
      this.successMessage.set('Image added. Press “Save” to keep it.');
    } catch {
      this.errorMessage.set('Could not read the image. Please try another one.');
    } finally {
      this.processing.set(false);
      this.cdr.detectChanges();
    }
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}