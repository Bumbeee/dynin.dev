import { useState } from 'react';
import { Grid3x3, LayoutGrid, Filter, X, Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Translation, Project, ProjectCategory, ViewMode, Language } from '@shared/types';
import { ProjectCarousel } from './ProjectCarousel';
import { ProjectGrid } from './ProjectGrid';

interface ProjectsSectionProps {
  t: Translation;
  language: Language;
  projects: Project[];
  onProjectClick: (project: Project) => void;
  skillFilter: string | null;
  onClearFilter: () => void;
  isEditMode?: boolean;
  onAdd?: () => void;
  onEdit?: (project: Project) => void;
  onDelete?: (id: number) => void;
}

export function ProjectsSection({
  t,
  language,
  projects,
  onProjectClick,
  skillFilter,
  onClearFilter,
  isEditMode = false,
  onAdd,
  onEdit,
  onDelete,
}: ProjectsSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('carousel');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('golang');
  const [localSkillFilters, setLocalSkillFilters] = useState<string[]>([]);

  // Объединяем внешний и локальный фильтр
  const currentFilters = skillFilter ? [skillFilter] : localSkillFilters;

  // Фильтрация проектов
  let filteredProjects = projects.filter(p => p.category === activeCategory);

  if (currentFilters.length > 0) {
    filteredProjects = filteredProjects.filter(
      p => p.skills && p.skills.some(skill => currentFilters.includes(skill))
    );
  }

  // Получаем уникальные навыки для текущей категории
  const availableSkills = Array.from(
    new Set(projects.filter(p => p.category === activeCategory).flatMap(p => p.skills || []))
  ).sort();

  // Toggle skill filter
  const toggleSkillFilter = (skill: string) => {
    setLocalSkillFilters(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  // Clear all local filters
  const clearAllFilters = () => {
    setLocalSkillFilters([]);
  };

  return (
    <section id="projects" className="bg-white px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 text-center sm:mb-8">
          <div className="mb-4 flex items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl">{t.projects.title}</h2>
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
          <p className="text-sm text-gray-600 sm:text-base">{t.projects.subtitle}</p>
        </div>

        {/* Skill Filter Badge */}
        {skillFilter && (
          <div className="mb-4 flex justify-center sm:mb-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-2 text-blue-600 sm:px-4">
              <Filter className="h-4 w-4" />
              <span className="text-xs sm:text-sm">
                {t.skills.filterBySkill}: <strong>{skillFilter}</strong>
              </span>
              <button
                onClick={onClearFilter}
                className="rounded-full p-1 transition-colors hover:bg-blue-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Category Switcher */}
        <div className="mb-4 flex justify-center sm:mb-6">
          <div className="inline-flex w-full max-w-md gap-2 rounded-lg bg-gray-100 p-1 sm:w-auto">
            <Button
              size="lg"
              variant={activeCategory === 'golang' ? 'default' : 'ghost'}
              onClick={() => {
                setActiveCategory('golang');
                clearAllFilters();
              }}
              className={`flex-1 transition-all sm:flex-initial ${
                activeCategory === 'golang'
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-md'
                  : 'hover:bg-white'
              }`}
            >
              Golang
            </Button>
            <Button
              size="lg"
              variant={activeCategory === 'salesforce' ? 'default' : 'ghost'}
              onClick={() => {
                setActiveCategory('salesforce');
                clearAllFilters();
              }}
              className={`flex-1 transition-all sm:flex-initial ${
                activeCategory === 'salesforce'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                  : 'hover:bg-white'
              }`}
            >
              Salesforce
            </Button>
          </div>
        </div>

        {/* Skill Filter Dropdown */}
        {!skillFilter && availableSkills.length > 0 && (
          <div className="mb-4 sm:mb-6">
            <div className="mx-auto max-w-4xl">
              {/* Filter Header */}
              <div className="mb-3 flex items-center justify-between px-2 sm:mb-4">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-600 sm:h-5 sm:w-5" />
                  <span className="text-xs font-medium text-gray-700 sm:text-sm">
                    {language === 'ru' ? 'Фильтр по навыкам' : 'Filter by skills'}
                  </span>
                  {localSkillFilters.length > 0 && (
                    <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-2 py-1 text-xs font-bold text-white">
                      {localSkillFilters.length}
                    </span>
                  )}
                </div>
                {localSkillFilters.length > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="flex items-center gap-1 rounded-full px-2 py-1.5 text-xs text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-900 sm:px-3 sm:text-sm"
                  >
                    <X className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">
                      {language === 'ru' ? 'Сбросить все' : 'Clear all'}
                    </span>
                    <span className="sm:hidden">{language === 'ru' ? 'Сбросить' : 'Clear'}</span>
                  </button>
                )}
              </div>

              {/* Skill Pills */}
              <div className="flex flex-wrap justify-center gap-2">
                {availableSkills.map(skill => {
                  const isSelected = localSkillFilters.includes(skill);
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkillFilter(skill)}
                      className={`transform rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                        isSelected
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-300/50'
                          : 'border-2 border-gray-300 bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600'
                      } `}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* View Mode Switcher */}
        <div className="mb-8 flex justify-center">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={viewMode === 'carousel' ? 'default' : 'outline'}
              onClick={() => setViewMode('carousel')}
              className={
                viewMode === 'carousel' ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''
              }
            >
              <LayoutGrid className="mr-2 h-4 w-4" />
              {language === 'ru' ? 'Карточки' : 'Cards'}
            </Button>
            <Button
              size="sm"
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? 'bg-gradient-to-r from-blue-600 to-purple-600' : ''}
            >
              <Grid3x3 className="mr-2 h-4 w-4" />
              {language === 'ru' ? 'Все' : 'All'}
            </Button>
          </div>
        </div>

        {/* Projects Display */}
        {filteredProjects.length > 0 ? (
          viewMode === 'carousel' ? (
            <ProjectCarousel
              projects={filteredProjects}
              onProjectClick={onProjectClick}
              isEditMode={isEditMode}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ) : (
            <ProjectGrid
              projects={filteredProjects}
              onProjectClick={onProjectClick}
              isEditMode={isEditMode}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )
        ) : (
          <div className="rounded-lg bg-gray-50 py-12 text-center">
            <Filter className="mx-auto mb-4 h-12 w-12 text-gray-400" />
            <p className="mb-4 text-gray-600">
              {language === 'ru'
                ? 'Проектов с выбранными навыками не найдено'
                : 'No projects found with selected skills'}
            </p>
            {(skillFilter || localSkillFilters.length > 0) && (
              <Button
                onClick={() => {
                  if (skillFilter) {
                    onClearFilter();
                  } else {
                    clearAllFilters();
                  }
                }}
                variant="outline"
              >
                {language === 'ru' ? 'Сбросить фильтры' : 'Clear filters'}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
