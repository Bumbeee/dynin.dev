import { Plus, Trash2, Edit, Info } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Card } from '@shared/ui/card';
import { Translation, ExperienceItem } from '@shared/types';

interface ExperienceSectionProps {
  t: Translation;
  experienceItems: ExperienceItem[];
  isEditMode?: boolean;
  onAdd?: () => void;
  onEdit?: (exp: ExperienceItem) => void;
  onDelete?: (id: string) => void;
  onShowDetails?: (exp: ExperienceItem) => void;
}

export function ExperienceSection({
  t,
  experienceItems,
  isEditMode = false,
  onAdd,
  onEdit,
  onDelete,
  onShowDetails,
}: ExperienceSectionProps) {
  // Сортировка по порядку
  const sortedItems = [...experienceItems].sort((a, b) => a.order - b.order);

  return (
    <section id="experience" className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl">{t.experience.title}</h2>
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
          <p className="text-sm text-gray-600 sm:text-base">{t.experience.subtitle}</p>
        </div>
        <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8">
          {sortedItems.map((item, index) => {
            // Определяем цвет в зависимости от order
            const getOrderColor = (order: number) => {
              if (order === 1) return 'from-orange-500 to-yellow-500';
              if (order === 2) return 'from-blue-600 to-purple-600';
              if (order === 3) return 'from-purple-600 to-pink-600';
              return 'from-gray-500 to-gray-600';
            };

            return (
              <Card
                key={item.id}
                className={`group relative cursor-pointer p-8 transition-shadow hover:shadow-xl ${
                  item.isCurrentlyLearning ? 'border-l-4 border-orange-500' : ''
                }`}
                onClick={() => !isEditMode && onShowDetails?.(item)}
              >
                {/* Edit Mode Buttons */}
                {isEditMode && (
                  <div className="absolute top-4 right-4 z-10 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                    {onEdit && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={e => {
                          e.stopPropagation();
                          onEdit(item);
                        }}
                        className="h-8 w-8 bg-white/90"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={e => {
                          e.stopPropagation();
                          onDelete(item.id);
                        }}
                        className="h-8 w-8 bg-white/90 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )}

                {/* View Details Button on Hover */}
                {!isEditMode &&
                  onShowDetails &&
                  (item.achievements || item.responsibilities || item.technologies) && (
                    <div className="absolute inset-0 flex items-end justify-center rounded-lg bg-gradient-to-t from-black/60 to-transparent pb-6 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={e => {
                          e.stopPropagation();
                          onShowDetails(item);
                        }}
                        className="gap-2 text-white hover:bg-white/20 hover:text-white"
                      >
                        <Info className="h-4 w-4" />
                        {t.projects.moreDetails}
                      </Button>
                    </div>
                  )}

                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r text-white ${
                      item.isCurrentlyLearning
                        ? 'from-orange-500 to-yellow-500'
                        : getOrderColor(item.order)
                    }`}
                  >
                    {item.isCurrentlyLearning ? '⚡' : item.order}
                  </div>
                  <div className="flex-1">
                    <div
                      className={`mb-1 text-sm ${
                        item.isCurrentlyLearning ? 'text-orange-600' : 'text-gray-500'
                      }`}
                    >
                      {item.period}
                    </div>
                    <h3 className="mb-2 text-xl">{item.title}</h3>
                    <p
                      className={`mb-3 ${
                        item.isCurrentlyLearning ? 'text-orange-600' : 'text-blue-600'
                      }`}
                    >
                      {item.company}
                    </p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
