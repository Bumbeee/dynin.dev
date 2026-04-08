import { useState } from 'react';
import { Plus, Trash2, Edit, Info } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Translation, Skill, Language } from '@shared/types';

interface SkillsSectionProps {
  t: Translation;
  skills: Skill[];
  isEditMode?: boolean;
  onSkillFilter?: (skillId: string | null) => void;
  onAdd?: () => void;
  onEdit?: (skill: Skill) => void;
  onDelete?: (id: string) => void;
  onSkillDetail?: (skill: Skill) => void;
  language: Language;
}

export function SkillsSection({
  t,
  skills,
  isEditMode = false,
  onSkillFilter,
  onAdd,
  onEdit,
  onDelete,
  onSkillDetail,
  language,
}: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'golang' | 'salesforce'>('golang');

  // Фильтрация навыков по категории
  const filteredSkills = skills.filter(skill => skill.category === activeCategory);

  const handleSkillClick = (skillId: string) => {
    if (onSkillFilter) {
      onSkillFilter(skillId);
      // Прокрутка к секции проектов
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        const offset = 80;
        const elementPosition = projectsSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section id="skills" className="bg-white px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl">{t.skills.title}</h2>
            {isEditMode && onAdd && (
              <Button
                onClick={onAdd}
                size="icon"
                className="bg-gradient-to-r from-blue-600 to-purple-600"
              >
                <Plus className="h-5 w-5" />
              </Button>
            )}
          </div>
          <p className="text-sm text-gray-600 sm:text-base">{t.skills.subtitle}</p>
        </div>

        {/* Category Switcher */}
        <div className="mb-8 flex justify-center sm:mb-12">
          <div className="inline-flex w-full max-w-md gap-2 rounded-lg bg-gray-100 p-1 sm:w-auto">
            <Button
              size="lg"
              variant={activeCategory === 'golang' ? 'default' : 'ghost'}
              onClick={() => setActiveCategory('golang')}
              className={`flex-1 text-sm transition-all sm:flex-initial sm:text-base ${
                activeCategory === 'golang'
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-md'
                  : 'hover:bg-white'
              }`}
            >
              <span className="hidden sm:inline">Golang {t.skills.learning}</span>
              <span className="sm:hidden">Golang</span>
            </Button>
            <Button
              size="lg"
              variant={activeCategory === 'salesforce' ? 'default' : 'ghost'}
              onClick={() => setActiveCategory('salesforce')}
              className={`flex-1 text-sm transition-all sm:flex-initial sm:text-base ${
                activeCategory === 'salesforce'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'hover:bg-white'
              }`}
            >
              Salesforce
            </Button>
          </div>
        </div>

        {/* Skills Display */}
        <div className="mx-auto max-w-3xl">
          <div className="space-y-6">
            {filteredSkills.map(skill => (
              <div key={skill.id} className={`${isEditMode ? 'group relative' : ''}`}>
                {isEditMode && (
                  <div className="absolute top-0 -right-16 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    {onEdit && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onEdit(skill)}
                        className="h-8 w-8"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onDelete(skill.id)}
                        className="h-8 w-8 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                    {onSkillDetail && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onSkillDetail(skill)}
                        className="h-8 w-8 text-blue-600 hover:text-blue-700"
                      >
                        <Info className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )}
                <div className="mb-2 flex justify-between">
                  <button
                    onClick={() => {
                      if (isEditMode) return;
                      if (onSkillDetail) {
                        onSkillDetail(skill);
                      } else if (skill.id) {
                        handleSkillClick(skill.id);
                      }
                    }}
                    className={`text-left text-lg transition-colors ${
                      !isEditMode ? 'cursor-pointer hover:text-blue-600' : 'cursor-default'
                    }`}
                  >
                    {skill.name}
                  </button>
                  <span
                    className={
                      activeCategory === 'golang'
                        ? 'text-orange-600'
                        : activeCategory === 'salesforce'
                          ? 'text-blue-600'
                          : 'text-green-600'
                    }
                  >
                    {skill.level}%
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      activeCategory === 'golang'
                        ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
                        : activeCategory === 'salesforce'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                          : 'bg-gradient-to-r from-green-500 to-teal-500'
                    }`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
