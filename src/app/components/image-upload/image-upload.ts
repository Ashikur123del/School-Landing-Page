import { Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const MAX_FILE_BYTES = 10 * 1024 * 1024;

@Component({
  selector: 'app-image-upload',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ImageUpload),
      multi: true,
    },
  ],
  templateUrl: './image-upload.html',
})
export class ImageUpload implements ControlValueAccessor {
  readonly maxWidth = input(800);

  value = signal('');
  error = signal('');
  processing = signal(false);
  disabled = false;

  private onChange: (value: string) => void = () => {};

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(): void {}

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || this.processing()) return;

    this.error.set('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      this.error.set('Please choose a JPG, PNG or WEBP image.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      this.error.set('The image must be smaller than 10 MB.');
      return;
    }

    this.processing.set(true);
    try {
      const dataUrl = await compress(file, this.maxWidth());
      this.value.set(dataUrl);
      this.onChange(dataUrl);
    } catch {
      this.error.set('Could not read the image. Please try another one.');
    } finally {
      this.processing.set(false);
    }
  }

  clear(): void {
    this.value.set('');
    this.onChange('');
  }
}

// Shrinks the image and returns base64 (JPEG)
async function compress(file: File, maxWidth: number): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  let width = Math.min(bitmap.width, maxWidth);
  let quality = 0.82;
  let result = '';

  do {
    canvas.width = Math.round(width);
    canvas.height = Math.round((bitmap.height * width) / bitmap.width);
    ctx.fillStyle = '#fff'; // keeps transparent PNGs from turning black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    result = canvas.toDataURL('image/jpeg', quality);
    width *= 0.85;
    quality = Math.max(0.6, quality - 0.07);
  } while (result.length > 300_000 && width > 150);

  bitmap.close();
  return result;
}
