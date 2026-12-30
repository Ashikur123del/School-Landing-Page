export interface FooterLink {
  label: string;
  link: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterSocial {
  /** Font Awesome icon class, e.g. fa-facebook-f */
  icon: string;
  link: string;
  /** Tailwind background class, e.g. bg-blue-600 */
  bg: string;
}

export interface FooterContent {
  logo: string;
  schoolName: string;
  description: string;
  socials: FooterSocial[];
  columns: FooterColumn[];
  copyright: string;
  helpQuestion: string;
  phone: string;
  subscribePlaceholder: string;
  subscribeButton: string;
}

export const FOOTER_DEFAULT: FooterContent = {
  logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Athens_Academy_crest.png',
  schoolName: 'A.K School',
  description:
    'Great lesson ideas and lesson plans for ESL teachers! Educators can customize lessons as best plans to knowledge.',
  socials: [
    { icon: 'fa-facebook-f', link: '#', bg: 'bg-blue-600' },
    { icon: 'fa-twitter', link: '#', bg: 'bg-blue-800' },
    { icon: 'fa-instagram', link: '#', bg: 'bg-blue-800' },
    { icon: 'fa-linkedin-in', link: '#', bg: 'bg-blue-800' },
  ],
  columns: [
    {
      title: 'Online Platform',
      links: [
        { label: 'Proper Guidelines', link: '#' },
        { label: 'Digital Library', link: '#' },
        { label: 'Compare Us', link: '#' },
        { label: 'Become Instructor', link: '#' },
        { label: 'Build Career', link: '#' },
      ],
    },
    {
      title: 'Browse Courses',
      links: [
        { label: 'Development', link: '#' },
        { label: 'Business', link: '#' },
        { label: 'Health & Fitness', link: '#' },
        { label: 'Life Styles', link: '#' },
        { label: 'Photography', link: '#' },
      ],
    },
    {
      title: 'Insight Community',
      links: [
        { label: 'Global Partners', link: '#' },
        { label: 'Forum', link: '#' },
        { label: 'Help & Support', link: '#' },
        { label: 'Community', link: '#' },
        { label: 'Documentation', link: '#' },
      ],
    },
  ],
  copyright: '© Copyrighted & Designed by',
  helpQuestion: 'Have a question? Call us 24/7',
  phone: '(+880) 1759741135',
  subscribePlaceholder: 'Enter email',
  subscribeButton: 'Subscribe',
};

export function cloneFooterContent(data: FooterContent): FooterContent {
  return JSON.parse(JSON.stringify(data)) as FooterContent;
}

export function createDefaultFooterContent(): FooterContent {
  return cloneFooterContent(FOOTER_DEFAULT);
}

function str(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function obj(value: unknown): any {
  return value && typeof value === 'object' ? value : {};
}

export function normalizeFooterContent(input: unknown): FooterContent {
  const d = createDefaultFooterContent();
  if (!input || typeof input !== 'object') return d;

  const raw = input as Record<string, unknown>;

  const socialsRaw = Array.isArray(raw['socials']) ? raw['socials'] : null;
  const socials: FooterSocial[] = socialsRaw
    ? socialsRaw.map((item, index) => {
        const r = obj(item);
        const def = d.socials[index] ?? d.socials[d.socials.length - 1];
        return {
          icon: str(r.icon, def?.icon ?? 'fa-link'),
          link: str(r.link, def?.link ?? '#'),
          bg: str(r.bg, def?.bg ?? 'bg-blue-600'),
        };
      })
    : d.socials;

  const columnsRaw = Array.isArray(raw['columns']) ? raw['columns'] : null;
  const columns: FooterColumn[] = columnsRaw
    ? columnsRaw.map((item, index) => {
        const r = obj(item);
        const def = d.columns[index] ?? d.columns[d.columns.length - 1];
        const linksRaw: unknown[] = Array.isArray(r.links) ? r.links : [];
        const links: FooterLink[] = linksRaw.map((linkItem: unknown, linkIndex: number) => {
          const l = obj(linkItem);
          const linkDef = def?.links[linkIndex] ?? { label: '', link: '#' };
          return {
            label: str(l.label, linkDef.label),
            link: str(l.link, linkDef.link),
          };
        });
        return {
          title: str(r.title, def?.title ?? ''),
          links: linksRaw.length ? links : (def?.links ?? []),
        };
      })
    : d.columns;

  return {
    logo: str(raw['logo'], d.logo),
    schoolName: str(raw['schoolName'], d.schoolName),
    description: str(raw['description'], d.description),
    socials,
    columns,
    copyright: str(raw['copyright'], d.copyright),
    helpQuestion: str(raw['helpQuestion'], d.helpQuestion),
    phone: str(raw['phone'], d.phone),
    subscribePlaceholder: str(raw['subscribePlaceholder'], d.subscribePlaceholder),
    subscribeButton: str(raw['subscribeButton'], d.subscribeButton),
  };
}
