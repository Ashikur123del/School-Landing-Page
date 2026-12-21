import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

export type TranslateLang = 'bn' | 'en';

@Injectable({ providedIn: 'root' })
export class GoogleTranslateService {
    private platformId = inject(PLATFORM_ID);
    private observerStarted = false;

    private get isBrowser(): boolean {
        return isPlatformBrowser(this.platformId) && typeof document !== 'undefined';
    }

    constructor() {
        if (this.isBrowser) {
            this.startBannerGuard();
        }
    }

    private hideBanner(): void {
        document.documentElement.style.setProperty('top', '0px', 'important');
        document.documentElement.style.setProperty('margin-top', '0px', 'important');
        document.body.style.setProperty('top', '0px', 'important');
        document.body.style.setProperty('margin-top', '0px', 'important');
        document.body.style.setProperty('position', 'static', 'important');

        document
            .querySelectorAll<HTMLElement>(
                'iframe.goog-te-banner-frame, .goog-te-banner-frame, #goog-gt-tt, .goog-te-balloon-frame, .VIpgJd-ZVi9od-ORHb'
            )
            .forEach((el) => {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
                el.style.setProperty('height', '0px', 'important');
            });

        Array.from(document.body.children).forEach((child) => {
            const el = child as HTMLElement;
            if (
                el.id !== 'google_translate_element' &&
                (el.classList.contains('skiptranslate') || el.classList.contains('goog-te-spinner-pos'))
            ) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('height', '0px', 'important');
            }
        });
    }

    private startBannerGuard(): void {
        if (this.observerStarted) return;
        this.observerStarted = true;

        this.hideBanner();

        const observer = new MutationObserver(() => this.hideBanner());
        observer.observe(document.documentElement, {
            attributes: true,
            childList: true,
            subtree: true,
            attributeFilter: ['style', 'class'],
        });
    }

    private writeGoogTransCookie(value: string | null): void {
        const hostname = window.location.hostname;
        const domains = ['', hostname, hostname ? `.${hostname}` : ''].filter(Boolean);

        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        for (const d of domains) {
            document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=${d};`;
        }

        if (value) {
            document.cookie = `googtrans=${value}; path=/;`;
            if (hostname && hostname !== 'localhost' && hostname !== '127.0.0.1') {
                document.cookie = `googtrans=${value}; path=/; domain=.${hostname};`;
            }
        }
    }

    getCurrentLanguage(): TranslateLang {
        if (!this.isBrowser) return 'bn';
        const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/(bn|en)/);
        return match?.[1] === 'en' ? 'en' : 'bn';
    }

    setLanguage(lang: TranslateLang): void {
        if (!this.isBrowser) return;

        if (lang === 'bn') {
            this.writeGoogTransCookie(null);
        } else {
            this.writeGoogTransCookie('/bn/en');
        }

        const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
        if (select) {
            select.value = lang;
            select.dispatchEvent(new Event('change', { bubbles: true }));

            if (lang === 'bn') {
                setTimeout(() => {
                    if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
                        window.location.reload();
                    }
                }, 400);
            }
            setTimeout(() => this.hideBanner(), 200);
            return;
        }

        window.location.reload();
    }
}