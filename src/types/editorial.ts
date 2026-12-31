export type Category = 'fashion' | 'culture' | 'art' | 'photography';

export type FilterOption = 'all' | Category;

export type PlateKind =
  | 'charred-monoliths'
  | 'selvedge-oxidation'
  | 'print-zines'
  | 'darkroom-sheet'
  | 'contributor-klara'
  | 'contributor-sora'
  | 'contributor-mateo';

export interface ArticleMedia {
  src?: string;
  plate?: PlateKind;
  alt: string;
  caption?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  categoryLabel: string;
  date: string;
  publishedLabel: string;
  readTime: string;
  location: string;
  authorId: string;
  authorName: string;
  photographerName: string;
  issueNote: string;
  coverMedia: ArticleMedia;
  diptychLeft: ArticleMedia;
  diptychRight: ArticleMedia;
  paragraphs: string[];
  pullQuote: {
    text: string;
    attribution: string;
  };
  keywords: string[];
  featured?: boolean;
  isExtra?: boolean;
}

export interface Contributor {
  id: string;
  name: string;
  city: string;
  role: string;
  bio: string;
  shortBio: string;
  initials: string;
  indexCode: string;
  plate: PlateKind;
  image?: string;
}

export interface DepartmentSummary {
  category: Category;
  label: string;
  countText: string;
}

export interface PhilosophyItem {
  title: string;
  description: string;
}
