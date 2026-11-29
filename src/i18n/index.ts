import { enMessages } from './en';

export type SupportedLocale = 'en';

const dictionaries = {
  en: enMessages,
} as const;

export function getMessages(locale: SupportedLocale = 'en') {
  return dictionaries[locale] ?? enMessages;
}

export function formatMessage(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  );
}
