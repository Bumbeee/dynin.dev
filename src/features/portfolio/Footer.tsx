import { Mail, Github, Linkedin, Phone, MessageSquare, Heart } from 'lucide-react';
import { Translation, Language } from '@shared/types';

interface FooterProps {
  t: Translation;
  language: Language;
  onNavigate: (sectionId: string) => void;
  onContactClick: () => void;
}

export function Footer({ t, language, onNavigate, onContactClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'skills', label: t.nav.skills },
    { id: 'general-skills', label: t.generalSkills.title },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
  ];

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
      color: 'hover:text-blue-400',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/yourprofile',
      href: 'https://linkedin.com/in/yourprofile',
      color: 'hover:text-blue-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/yourusername',
      href: 'https://github.com/yourusername',
      color: 'hover:text-gray-400',
    },
    {
      icon: Phone,
      label: language === 'ru' ? 'Телефон' : 'Phone',
      value: '+7 (900) 123-45-67',
      href: 'tel:+79001234567',
      color: 'hover:text-green-400',
    },
    {
      icon: MessageSquare,
      label: 'Telegram',
      value: '@yourusername',
      href: 'https://t.me/yourusername',
      color: 'hover:text-blue-400',
    },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3
              className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-2xl text-transparent"
              style={{ fontWeight: 700 }}
            >
              {language === 'ru' ? 'Ваше Имя' : 'Your Name'}
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              {language === 'ru'
                ? 'Salesforce Developer с 5-летним опытом, изучающий Golang и переходящий в backend разработку.'
                : 'Salesforce Developer with 5 years of experience, learning Golang and transitioning to backend development.'}
            </p>
            <button
              onClick={onContactClick}
              className="inline-flex transform items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-medium shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-700 hover:to-purple-700 hover:shadow-xl"
            >
              <Mail className="h-4 w-4" />
              {t.nav.contactBtn}
            </button>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="mb-4 text-lg font-semibold text-white">
              {language === 'ru' ? 'Навигация' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              {navItems.map(item => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="inline-block transform text-sm text-slate-400 transition-colors duration-200 hover:translate-x-1 hover:text-white"
                  >
                    → {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="mb-4 text-lg font-semibold text-white">
              {language === 'ru' ? 'Контакты' : 'Contact Information'}
            </h4>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {contactLinks.map(contact => (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 rounded-lg bg-slate-800/50 p-3 transition-all duration-300 ${contact.color} group hover:bg-slate-700/50`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700 transition-transform duration-300 group-hover:scale-110">
                    <contact.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-0.5 text-xs text-slate-500">{contact.label}</div>
                    <div className="truncate text-sm">{contact.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-center text-sm text-slate-400 sm:text-left">
              © {currentYear} {language === 'ru' ? 'Все права защищены' : 'All rights reserved'}
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-400">
              {language === 'ru' ? 'Сделано с' : 'Made with'}
              <Heart className="h-4 w-4 fill-current text-red-500" />
              {language === 'ru' ? 'и React' : 'and React'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
