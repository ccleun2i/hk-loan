
export type Language = 'en' | 'zh-HK';

export interface LocalizationContent {
  [key: string]: string | { [key: string]: string };
}

export interface AllContent {
  en: LocalizationContent;
  'zh-HK': LocalizationContent;
}
