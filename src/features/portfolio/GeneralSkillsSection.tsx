import { Plus, Trash2, Edit } from 'lucide-react';
import { Button } from '@shared/ui/button';
import { Card } from '@shared/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Translation, GeneralSkill } from '@shared/types';

interface GeneralSkillsSectionProps {
  t: Translation;
  generalSkills: GeneralSkill[];
  isEditMode?: boolean;
  onAdd?: () => void;
  onEdit?: (skill: GeneralSkill) => void;
  onDelete?: (id: string) => void;
}

export function GeneralSkillsSection({
  t,
  generalSkills,
  isEditMode = false,
  onAdd,
  onEdit,
  onDelete,
}: GeneralSkillsSectionProps) {
  return (
    <section id="general-skills" className="px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-4">
            <h2 className="text-3xl sm:text-4xl">{t.generalSkills.title}</h2>
            {isEditMode && onAdd && (
              <Button
                onClick={onAdd}
                size="icon"
                className="bg-gradient-to-r from-green-500 to-teal-500"
              >
                <Plus className="h-5 w-5" />
              </Button>
            )}
          </div>
          <p className="text-sm text-gray-600 sm:text-base">{t.generalSkills.subtitle}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {generalSkills.map(skill => (
            <Card
              key={skill.id}
              className={`p-6 transition-shadow hover:shadow-lg ${
                isEditMode ? 'group relative' : ''
              }`}
            >
              {isEditMode && (
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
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
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-teal-500">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 text-lg">{skill.name}</h3>
                  {skill.description && (
                    <p className="text-sm leading-relaxed text-gray-600">{skill.description}</p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
