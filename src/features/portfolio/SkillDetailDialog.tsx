import { X, Edit, Check } from 'lucide-react';
import { Dialog, DialogContent } from '@shared/ui/dialog';
import { Button } from '@shared/ui/button';
import { Skill, Language } from '@shared/types';
import { useState } from 'react';
import { Textarea } from '@shared/ui/textarea';
import { Input } from '@shared/ui/input';

interface SkillDetailDialogProps {
  skill: Skill | null;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  isEditMode?: boolean;
  onSave?: (skill: Skill) => void;
}

export function SkillDetailDialog({
  skill,
  isOpen,
  onClose,
  language,
  isEditMode = false,
  onSave,
}: SkillDetailDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedSkill, setEditedSkill] = useState<Skill | null>(skill);

  if (!skill) return null;

  const handleSave = () => {
    if (editedSkill && onSave) {
      onSave(editedSkill);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedSkill(skill);
    setIsEditing(false);
  };

  const currentSkill = isEditing ? editedSkill : skill;
  if (!currentSkill) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <div className="mb-6 flex items-start justify-between">
          <div className="flex-1">
            {isEditing ? (
              <Input
                value={currentSkill.name}
                onChange={e => setEditedSkill({ ...currentSkill, name: e.target.value })}
                className="mb-2 text-2xl"
              />
            ) : (
              <h2 className="mb-2 text-3xl">{currentSkill.name}</h2>
            )}
            <div className="mb-4 flex items-center gap-4">
              <div className="h-3 flex-1 rounded-full bg-gray-200">
                <div
                  className={`h-3 rounded-full ${
                    currentSkill.category === 'golang'
                      ? 'bg-gradient-to-r from-orange-500 to-yellow-500'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600'
                  }`}
                  style={{ width: `${currentSkill.level}%` }}
                />
              </div>
              {isEditing ? (
                <Input
                  type="number"
                  value={currentSkill.level}
                  onChange={e => setEditedSkill({ ...currentSkill, level: Number(e.target.value) })}
                  className="w-20"
                  min="0"
                  max="100"
                />
              ) : (
                <span className="text-lg font-semibold">{currentSkill.level}%</span>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {isEditMode && !isEditing && (
              <Button
                onClick={() => {
                  setEditedSkill(skill);
                  setIsEditing(true);
                }}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <Edit className="h-4 w-4" />
                {language === 'ru' ? 'Редактировать' : 'Edit'}
              </Button>
            )}
            {isEditing && (
              <>
                <Button
                  onClick={handleSave}
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  <Check className="h-4 w-4" />
                  {language === 'ru' ? 'Сохранить' : 'Save'}
                </Button>
                <Button onClick={handleCancel} variant="outline" size="sm" className="gap-2">
                  <X className="h-4 w-4" />
                  {language === 'ru' ? 'Отмена' : 'Cancel'}
                </Button>
              </>
            )}
            {!isEditing && (
              <Button onClick={onClose} variant="ghost" size="icon" className="rounded-full">
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Description */}
          {isEditing ? (
            <div>
              <label className="mb-1 block text-sm text-gray-600">
                {language === 'ru' ? 'Краткое описание' : 'Short Description'}
              </label>
              <Textarea
                value={currentSkill.description || ''}
                onChange={e => setEditedSkill({ ...currentSkill, description: e.target.value })}
                rows={2}
              />
            </div>
          ) : (
            currentSkill.description && (
              <div className="rounded-lg bg-gray-50 p-4">
                <p className="text-gray-700">{currentSkill.description}</p>
              </div>
            )
          )}

          {/* Detailed Description */}
          {isEditing ? (
            <div>
              <label className="mb-1 block text-sm text-gray-600">
                {language === 'ru' ? 'Подробное описание' : 'Detailed Description'}
              </label>
              <Textarea
                value={currentSkill.detailedDescription || ''}
                onChange={e =>
                  setEditedSkill({ ...currentSkill, detailedDescription: e.target.value })
                }
                rows={5}
              />
            </div>
          ) : (
            currentSkill.detailedDescription && (
              <div>
                <h3 className="mb-3 text-lg font-semibold">
                  {language === 'ru' ? 'Детальное описание' : 'Detailed Description'}
                </h3>
                <p className="leading-relaxed text-gray-700">{currentSkill.detailedDescription}</p>
              </div>
            )
          )}

          {/* Achievements */}
          {currentSkill.achievements && currentSkill.achievements.length > 0 && (
            <div>
              <h3 className="mb-3 text-lg font-semibold">
                {language === 'ru' ? 'Достижения' : 'Achievements'}
              </h3>
              {isEditing ? (
                <div className="space-y-2">
                  {currentSkill.achievements.map((achievement, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="mt-1 text-gray-400">•</span>
                      <Input
                        value={achievement}
                        onChange={e => {
                          const newAchievements = [...(currentSkill.achievements || [])];
                          newAchievements[index] = e.target.value;
                          setEditedSkill({ ...currentSkill, achievements: newAchievements });
                        }}
                        className="flex-1"
                      />
                      <Button
                        onClick={() => {
                          const newAchievements = currentSkill.achievements?.filter(
                            (_, i) => i !== index
                          );
                          setEditedSkill({ ...currentSkill, achievements: newAchievements });
                        }}
                        variant="ghost"
                        size="sm"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    onClick={() => {
                      const newAchievements = [...(currentSkill.achievements || []), ''];
                      setEditedSkill({ ...currentSkill, achievements: newAchievements });
                    }}
                    variant="outline"
                    size="sm"
                  >
                    {language === 'ru' ? '+ Добавить' : '+ Add'}
                  </Button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {currentSkill.achievements.map((achievement, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        className={`mt-1 ${
                          currentSkill.category === 'golang' ? 'text-orange-500' : 'text-blue-600'
                        }`}
                      >
                        ✓
                      </span>
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Category Badge */}
          <div className="flex gap-2 border-t pt-4">
            <span
              className={`rounded-full px-3 py-1 text-sm ${
                currentSkill.category === 'golang'
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-blue-100 text-blue-700'
              }`}
            >
              {currentSkill.category === 'golang' ? 'Golang' : 'Salesforce'}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
