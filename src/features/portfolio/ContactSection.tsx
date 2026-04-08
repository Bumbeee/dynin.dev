import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Phone,
  MessageSquare,
  Copy,
  Check,
  ExternalLink,
  Send,
  User,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Translation, Language, ContactInfo } from '@shared/types';

interface ContactSectionProps {
  t: Translation;
  language: Language;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactSection({ t, language, isOpen, onOpenChange }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const contactInfo: ContactInfo[] = [
    {
      id: 'email',
      icon: Mail,
      label: 'Email',
      value: 'your.email@example.com',
      action: 'mailto:your.email@example.com',
      color: 'blue',
    },
    {
      id: 'linkedin',
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      action: 'https://linkedin.com/in/yourprofile',
      color: 'blue',
    },
    {
      id: 'github',
      icon: Github,
      label: 'GitHub',
      value: 'github.com/yourusername',
      action: 'https://github.com/yourusername',
      color: 'gray',
    },
    {
      id: 'phone',
      icon: Phone,
      label: language === 'ru' ? 'Телефон' : 'Phone',
      value: '+7 (900) 123-45-67',
      action: 'tel:+79001234567',
      color: 'green',
    },
    {
      id: 'telegram',
      icon: MessageSquare,
      label: 'Telegram',
      value: '@yourusername',
      action: 'https://t.me/yourusername',
      color: 'blue',
    },
  ];

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader className="space-y-2 pb-2">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
            <Send className="h-6 w-6 text-white" />
          </div>
          <DialogTitle className="text-center text-xl sm:text-2xl">
            {t.contact.contactsTitle}
          </DialogTitle>
          <DialogDescription className="text-center text-sm">
            {t.contact.contactsDesc}
          </DialogDescription>
        </DialogHeader>

        {/* Contact Cards */}
        <div className="grid gap-3 py-4">
          {contactInfo.map(contact => {
            const gradientColors = {
              blue: 'from-blue-500 to-blue-600',
              green: 'from-green-500 to-green-600',
              gray: 'from-gray-700 to-gray-800',
            }[contact.color];

            const bgColors = {
              blue: 'bg-blue-50',
              green: 'bg-green-50',
              gray: 'bg-gray-50',
            }[contact.color];

            return (
              <div
                key={contact.id}
                className={`group relative overflow-hidden rounded-lg border border-gray-200 ${bgColors} transition-all duration-200 hover:border-gray-300 hover:shadow-md`}
              >
                <div className="flex items-center gap-3 p-3">
                  {/* Icon */}
                  <div
                    className={`h-10 w-10 rounded-lg bg-gradient-to-br ${gradientColors} flex flex-shrink-0 items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105`}
                  >
                    <contact.icon className="h-5 w-5 text-white" />
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                      {contact.label}
                    </div>
                    <div className="text-sm font-medium break-all text-gray-900">
                      {contact.value}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-shrink-0 gap-1.5">
                    <button
                      onClick={() => copyToClipboard(contact.value, contact.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white/80 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow"
                      title={language === 'ru' ? 'Копировать' : 'Copy'}
                    >
                      {copiedField === contact.id ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-gray-600" />
                      )}
                    </button>
                    <button
                      onClick={() => window.open(contact.action, '_blank')}
                      className="flex h-8 w-8 items-center justify-center rounded-md border border-gray-200 bg-white/80 shadow-sm transition-all duration-200 hover:border-gray-300 hover:bg-white hover:shadow"
                      title={language === 'ru' ? 'Открыть' : 'Open'}
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
