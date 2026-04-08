import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@shared/ui/dialog';
import { Button } from '@shared/ui/button';
import { Input } from '@shared/ui/input';
import { Label } from '@shared/ui/label';
import { Skill, Language } from '@shared/types';

interface SkillEditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  skill: Skill | null;
  onSave: (skill: Skill) => void;
  language: Language;
}

export function SkillEditDialog({
  isOpen,
  onOpenChange,
  skill,
  onSave,
  language,
}: SkillEditDialogProps) {
  const [formData, setFormData] = useState<Skill>({
    id: '',
    name: '',
    level: 50,
    category: 'golang',
  });

  useEffect(() => {
    if (skill) {
      setFormData(skill);
    } else {
      setFormData({
        id: `skill-${Date.now()}`,
        name: '',
        level: 50,
        category: 'golang',
      });
    }
  }, [skill, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {skill
              ? language === 'ru'
                ? 'Редактировать навык'
                : 'Edit Skill'
              : language === 'ru'
                ? 'Добавить навык'
                : 'Add Skill'}
          </DialogTitle>
          <DialogDescription>
            {language === 'ru' ? 'Заполните информацию о навыке' : 'Fill in skill information'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div>
            <Label htmlFor="name">{language === 'ru' ? 'Название' : 'Name'}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="category">{language === 'ru' ? 'Категория' : 'Category'}</Label>
            <select
              id="category"
              className="w-full rounded-md border border-gray-300 px-3 py-2"
              value={formData.category}
              onChange={e =>
                setFormData({ ...formData, category: e.target.value as 'golang' | 'salesforce' })
              }
            >
              <option value="golang">Golang</option>
              <option value="salesforce">Salesforce</option>
            </select>
          </div>

          <div>
            <Label htmlFor="level">
              {language === 'ru' ? 'Уровень' : 'Level'}: {formData.level}%
            </Label>
            <input
              id="level"
              type="range"
              min="0"
              max="100"
              value={formData.level}
              onChange={e => setFormData({ ...formData, level: Number(e.target.value) })}
              className="w-full"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
              {language === 'ru' ? 'Сохранить' : 'Save'}
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {language === 'ru' ? 'Отмена' : 'Cancel'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
