import { useState, useEffect } from 'react';
import { Menu, X, Lock } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Translation, Language } from '@shared/types';

interface NavigationProps {
  t: Translation;
  language: Language;
  activeSection: string;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
  onContactClick: () => void;
  onAdminClick: () => void;
}

export function Navigation({
  t,
  language,
  activeSection,
  onLanguageChange,
  onNavigate,
  onContactClick,
  onAdminClick,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'skills', label: t.nav.skills },
    { id: 'general-skills', label: t.generalSkills.title },
    { id: 'experience', label: t.nav.experience },
    { id: 'projects', label: t.nav.projects },
  ];

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 shadow-lg backdrop-blur-lg'
          : 'bg-white/95 shadow-md backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavigate('home')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-xl text-transparent sm:text-2xl"
            style={{ fontWeight: 700 }}
          >
            {language === 'ru' ? 'Ваше Имя' : 'Your Name'}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`relative text-sm transition-colors ${
                  activeSection === item.id ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute right-0 -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600"></span>
                )}
              </button>
            ))}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onLanguageChange(language === 'ru' ? 'en' : 'ru')}
              className="text-sm font-medium"
            >
              {language === 'ru' ? 'EN' : 'RU'}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onAdminClick}
              className="h-8 w-8"
              title={t.nav.admin}
            >
              <Lock className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90"
              onClick={onContactClick}
            >
              {t.nav.contactBtn}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="mt-4 space-y-2 pb-4 md:hidden">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full rounded-lg px-4 py-2 text-left transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onContactClick();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-left text-white transition-colors"
            >
              {t.nav.contactBtn}
            </button>
            <button
              onClick={() => onLanguageChange(language === 'ru' ? 'en' : 'ru')}
              className="block w-full rounded-lg px-4 py-2 text-left text-gray-600 transition-colors hover:bg-gray-100"
            >
              {language === 'ru' ? '🇬🇧 English' : '🇷🇺 Русский'}
            </button>
            <button
              onClick={() => {
                onAdminClick();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full rounded-lg px-4 py-2 text-left text-gray-600 transition-colors hover:bg-gray-100"
            >
              🔒 {t.nav.admin}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
