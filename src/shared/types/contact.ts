import type { EntityId, Language } from './common';
import type { LucideIconName } from './icons';

export interface Contact {
  id: EntityId;
  iconName: LucideIconName;
  value: string;
  action: 'email' | 'tel' | 'url';
  color?: string;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactTranslation {
  contactId: EntityId;
  lang: Language;
  label: string;
}

export interface ContactViewModel extends Contact, Omit<ContactTranslation, 'contactId' | 'lang'> {
  href: string;
}