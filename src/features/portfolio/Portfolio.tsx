import { useState, useEffect } from 'react';
import { Edit2 } from 'lucide-react';
import { Input } from '@shared/ui/input';
import { Button } from '@shared/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Label } from '@shared/ui/label';
import { Textarea } from '@shared/ui/textarea';
import { Navigation } from './Navigation';
import { HeroSection } from './HeroSection';
import { SkillsSection } from './SkillsSection';
import { SkillDetailDialog } from './SkillDetailDialog';
import { GeneralSkillsSection } from './GeneralSkillsSection';
import { ExperienceSection } from './ExperienceSection';
import { ExperienceDetailModal } from './ExperienceDetailModal';
import { ProjectsSection } from './ProjectsSection';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectEditDialog } from './ProjectEditDialog';
import { SkillEditDialog } from './SkillEditDialog';
import { GeneralSkillEditDialog } from './GeneralSkillEditDialog';
import { ExperienceEditDialog } from './ExperienceEditDialog';
import { translations } from '@shared/lib/translations';
import { getInitialProjects } from '@shared/lib/projects';
import {
  getInitialSkills,
  getInitialGeneralSkills,
  getInitialExperience,
  getInitialHeroContent,
} from '@shared/lib/content';
import { Language, Project, Skill, GeneralSkill, ExperienceItem, HeroContent } from '@shared/types';

// Простой пароль для демо (в реальном проекте использовать бэкенд)
const ADMIN_PASSWORD = 'admin123';

export function Portfolio() {
  const [language, setLanguage] = useState<Language>(() => {
    // Проверяем сохраненный язык в localStorage, иначе используем русский
    const savedLanguage = localStorage.getItem('language');
    return (savedLanguage as Language) || 'ru';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isProjectDetailOpen, setIsProjectDetailOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [isExperienceDetailOpen, setIsExperienceDetailOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<string | null>(null);

  // Data state
  const [heroContent, setHeroContent] = useState<HeroContent>({} as HeroContent);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [generalSkills, setGeneralSkills] = useState<GeneralSkill[]>([]);
  const [experience, setExperience] = useState<ExperienceItem[]>([]);

  // Admin state
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  // Dialog states for editing
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSkillDialogOpen, setIsSkillDialogOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isSkillDetailOpen, setIsSkillDetailOpen] = useState(false);
  const [isGeneralSkillDialogOpen, setIsGeneralSkillDialogOpen] = useState(false);
  const [editingGeneralSkill, setEditingGeneralSkill] = useState<GeneralSkill | null>(null);
  const [isExperienceDialogOpen, setIsExperienceDialogOpen] = useState(false);
  const [editingExperience, setEditingExperience] = useState<ExperienceItem | null>(null);

  const t = translations[language];

  // Сохраняем выбранный язык в localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Инициализация данных
  useEffect(() => {
    // Загружаем данные из localStorage или используем начальные
    const savedHero = localStorage.getItem('heroContent');
    const savedProjects = localStorage.getItem('projects');
    const savedSkills = localStorage.getItem('skills');
    const savedGeneralSkills = localStorage.getItem('generalSkills');
    const savedExperience = localStorage.getItem('experience');

    setHeroContent(savedHero ? JSON.parse(savedHero) : getInitialHeroContent(language));
    setProjects(savedProjects ? JSON.parse(savedProjects) : getInitialProjects(language));
    setSkills(savedSkills ? JSON.parse(savedSkills) : getInitialSkills());
    setGeneralSkills(
      savedGeneralSkills ? JSON.parse(savedGeneralSkills) : getInitialGeneralSkills(language)
    );
    setExperience(savedExperience ? JSON.parse(savedExperience) : getInitialExperience(language));
  }, [language]);

  // Отслеживание активной секции при скролле
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'general-skills', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleProjectClick = (project: Project) => {
    if (!isEditMode) {
      setSelectedProject(project);
      setIsProjectDetailOpen(true);
    }
  };

  const handleExperienceShowDetails = (exp: ExperienceItem) => {
    setSelectedExperience(exp);
    setIsExperienceDetailOpen(true);
  };

  const handleSkillFilter = (skillId: string | null) => {
    setSkillFilter(skillId);
  };

  const handleClearFilter = () => {
    setSkillFilter(null);
  };

  const handleAdminLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsEditMode(true);
      setIsAdminLoginOpen(false);
      setAdminPassword('');
      setAdminError('');
    } else {
      setAdminError(language === 'ru' ? 'Неверный пароль' : 'Incorrect password');
    }
  };

  const handleAdminLogout = () => {
    setIsEditMode(false);
  };

  // Project handlers
  const handleAddProject = () => {
    setEditingProject(null);
    setIsProjectDialogOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setIsProjectDialogOpen(true);
  };

  const handleDeleteProject = (id: number) => {
    if (confirm(language === 'ru' ? 'Удалить проект?' : 'Delete project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  // Skill handlers
  const handleAddSkill = () => {
    setEditingSkill(null);
    setIsSkillDialogOpen(true);
  };

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill);
    setIsSkillDialogOpen(true);
  };

  const handleDeleteSkill = (id: string) => {
    if (confirm(language === 'ru' ? 'Удалить навык?' : 'Delete skill?')) {
      setSkills(skills.filter(s => s.id !== id));
    }
  };

  // General Skill handlers
  const handleAddGeneralSkill = () => {
    setEditingGeneralSkill(null);
    setIsGeneralSkillDialogOpen(true);
  };

  const handleEditGeneralSkill = (skill: GeneralSkill) => {
    setEditingGeneralSkill(skill);
    setIsGeneralSkillDialogOpen(true);
  };

  const handleDeleteGeneralSkill = (id: string) => {
    if (confirm(language === 'ru' ? 'Удалить авык?' : 'Delete skill?')) {
      setGeneralSkills(generalSkills.filter(s => s.id !== id));
    }
  };

  // Experience handlers
  const handleAddExperience = () => {
    setEditingExperience(null);
    setIsExperienceDialogOpen(true);
  };

  const handleEditExperience = (exp: ExperienceItem) => {
    setEditingExperience(exp);
    setIsExperienceDialogOpen(true);
  };

  const handleDeleteExperience = (id: string) => {
    if (confirm(language === 'ru' ? 'Удалить запись?' : 'Delete entry?')) {
      setExperience(experience.filter(e => e.id !== id));
    }
  };

  // Hero handlers
  const handleSaveHeroContent = (content: HeroContent) => {
    setHeroContent(content);
  };

  // Save all changes to localStorage
  const handleSaveChanges = () => {
    localStorage.setItem('heroContent', JSON.stringify(heroContent));
    localStorage.setItem('projects', JSON.stringify(projects));
    localStorage.setItem('skills', JSON.stringify(skills));
    localStorage.setItem('generalSkills', JSON.stringify(generalSkills));
    localStorage.setItem('experience', JSON.stringify(experience));

    alert(language === 'ru' ? '✅ Изменения сохранены успешно!' : '✅ Changes saved successfully!');

    setIsEditMode(false);
  };

  // Reset to initial data
  const handleResetData = () => {
    if (
      confirm(
        language === 'ru'
          ? 'Вы уверены? Все изменения будут удалены.'
          : 'Are you sure? All changes will be lost.'
      )
    ) {
      localStorage.removeItem('heroContent');
      localStorage.removeItem('projects');
      localStorage.removeItem('skills');
      localStorage.removeItem('generalSkills');
      localStorage.removeItem('experience');

      setHeroContent(getInitialHeroContent(language));
      setProjects(getInitialProjects(language));
      setSkills(getInitialSkills());
      setGeneralSkills(getInitialGeneralSkills(language));
      setExperience(getInitialExperience(language));

      alert(
        language === 'ru'
          ? '✅ Данные сброшены к исходным значениям'
          : '✅ Data reset to initial values'
      );

      setIsEditMode(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navigation
        t={t}
        language={language}
        activeSection={activeSection}
        onLanguageChange={setLanguage}
        onNavigate={scrollToSection}
        onContactClick={() => setIsContactDialogOpen(true)}
        onAdminClick={() => setIsAdminLoginOpen(true)}
      />

      {/* Edit Mode Toggle */}
      {isEditMode && (
        <div className="fixed right-8 bottom-8 z-50 flex gap-4">
          <Button
            onClick={handleSaveChanges}
            size="lg"
            className="rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
          >
            💾 {t.admin.save}
          </Button>
          <Button
            onClick={handleResetData}
            variant="outline"
            size="lg"
            className="rounded-full shadow-lg"
          >
            🔄 {t.admin.reset}
          </Button>
          <div className="flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-white shadow-lg">
            <Edit2 className="h-5 w-5" />
            <span>{language === 'ru' ? 'Режим редактирования' : 'Edit Mode'}</span>
          </div>
          <Button
            onClick={handleAdminLogout}
            variant="outline"
            size="lg"
            className="rounded-full shadow-lg"
          >
            {t.admin.logout}
          </Button>
        </div>
      )}

      <HeroSection
        t={t}
        heroContent={heroContent}
        isEditMode={isEditMode}
        onSave={handleSaveHeroContent}
        onContactClick={() => setIsContactDialogOpen(true)}
        language={language}
      />

      <SkillsSection
        t={t}
        skills={skills}
        isEditMode={isEditMode}
        onSkillFilter={handleSkillFilter}
        onAdd={handleAddSkill}
        onEdit={handleEditSkill}
        onDelete={handleDeleteSkill}
        onSkillDetail={skill => {
          setSelectedSkill(skill);
          setIsSkillDetailOpen(true);
        }}
        language={language}
      />

      <GeneralSkillsSection
        t={t}
        generalSkills={generalSkills}
        isEditMode={isEditMode}
        onAdd={handleAddGeneralSkill}
        onEdit={handleEditGeneralSkill}
        onDelete={handleDeleteGeneralSkill}
      />

      <ExperienceSection
        t={t}
        experienceItems={experience}
        isEditMode={isEditMode}
        onAdd={handleAddExperience}
        onEdit={handleEditExperience}
        onDelete={handleDeleteExperience}
        onShowDetails={handleExperienceShowDetails}
      />

      <ProjectsSection
        t={t}
        language={language}
        projects={projects}
        onProjectClick={handleProjectClick}
        skillFilter={skillFilter}
        onClearFilter={handleClearFilter}
        isEditMode={isEditMode}
        onAdd={handleAddProject}
        onEdit={handleEditProject}
        onDelete={handleDeleteProject}
      />

      <ContactSection
        t={t}
        language={language}
        isOpen={isContactDialogOpen}
        onOpenChange={setIsContactDialogOpen}
      />

      <ProjectDetailModal
        t={t}
        language={language}
        project={selectedProject}
        isOpen={isProjectDetailOpen}
        onOpenChange={setIsProjectDetailOpen}
      />

      <ExperienceDetailModal
        experience={selectedExperience}
        isOpen={isExperienceDetailOpen}
        onOpenChange={setIsExperienceDetailOpen}
        language={language}
      />

      {/* Admin Login Dialog */}
      <Dialog open={isAdminLoginOpen} onOpenChange={setIsAdminLoginOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>{t.admin.title}</DialogTitle>
            <DialogDescription>
              {language === 'ru'
                ? 'Введите пароль для включения режима редактирования'
                : 'Enter password to enable edit mode'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="admin-password">{t.admin.password}</Label>
              <Input
                id="admin-password"
                type="password"
                value={adminPassword}
                onChange={e => {
                  setAdminPassword(e.target.value);
                  setAdminError('');
                }}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    handleAdminLogin();
                  }
                }}
                placeholder="admin123"
              />
              {adminError && <p className="mt-2 text-sm text-red-600">{adminError}</p>}
            </div>
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
              onClick={handleAdminLogin}
            >
              {t.admin.login}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Project Edit Dialog */}
      <ProjectEditDialog
        language={language}
        project={editingProject}
        isOpen={isProjectDialogOpen}
        onOpenChange={setIsProjectDialogOpen}
        onSave={project => {
          if (editingProject) {
            setProjects(projects.map(p => (p.id === project.id ? project : p)));
          } else {
            setProjects([...projects, project]);
          }
        }}
      />

      {/* Skill Edit Dialog */}
      <SkillEditDialog
        language={language}
        skill={editingSkill}
        isOpen={isSkillDialogOpen}
        onOpenChange={setIsSkillDialogOpen}
        onSave={skill => {
          if (editingSkill) {
            setSkills(skills.map(s => (s.id === skill.id ? skill : s)));
          } else {
            setSkills([...skills, skill]);
          }
        }}
      />

      {/* General Skill Edit Dialog */}
      <GeneralSkillEditDialog
        language={language}
        skill={editingGeneralSkill}
        isOpen={isGeneralSkillDialogOpen}
        onOpenChange={setIsGeneralSkillDialogOpen}
        onSave={skill => {
          if (editingGeneralSkill) {
            setGeneralSkills(generalSkills.map(s => (s.id === skill.id ? skill : s)));
          } else {
            setGeneralSkills([...generalSkills, skill]);
          }
        }}
      />

      {/* Experience Edit Dialog */}
      <ExperienceEditDialog
        language={language}
        experience={editingExperience}
        isOpen={isExperienceDialogOpen}
        onOpenChange={setIsExperienceDialogOpen}
        onSave={exp => {
          if (editingExperience) {
            setExperience(experience.map(e => (e.id === exp.id ? exp : e)));
          } else {
            setExperience([...experience, exp]);
          }
        }}
      />

      {/* Skill Detail Dialog */}
      <SkillDetailDialog
        skill={selectedSkill}
        isOpen={isSkillDetailOpen}
        onClose={() => setIsSkillDetailOpen(false)}
        language={language}
        isEditMode={isEditMode}
        onSave={skill => {
          setSkills(skills.map(s => (s.id === skill.id ? skill : s)));
          setSelectedSkill(skill);
        }}
      />

      <Footer
        t={t}
        language={language}
        onNavigate={scrollToSection}
        onContactClick={() => setIsContactDialogOpen(true)}
      />
    </div>
  );
}
